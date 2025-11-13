import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image: string
  size?: string
  color?: string
  maxQuantity: number
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  isSyncing: boolean

  // Actions
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  setCartOpen: (open: boolean) => void
  syncToDatabase: () => Promise<void>
  loadFromDatabase: () => Promise<void>

  // Computed values
  getTotalItems: () => number
  getTotalPrice: () => number
  getItem: (id: string) => CartItem | undefined
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      isSyncing: false,

      addItem: async (item) => {
        const cartItem: CartItem = {
          ...item,
          quantity: item.quantity || 1,
        }

        set((state) => {
          const existingItem = state.items.find(
            (i) =>
              i.productId === item.productId &&
              i.size === item.size &&
              i.color === item.color
          )

          if (existingItem) {
            // Update quantity if item exists
            const newQuantity = Math.min(
              existingItem.quantity + cartItem.quantity,
              existingItem.maxQuantity
            )

            return {
              items: state.items.map((i) =>
                i.id === existingItem.id
                  ? { ...i, quantity: newQuantity }
                  : i
              ),
            }
          }

          // Add new item
          return {
            items: [...state.items, { ...cartItem, id: `${Date.now()}-${Math.random()}` }],
          }
        })

        // Sync to database
        await get().syncToDatabase()
      },

      removeItem: async (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))

        // Sync to database
        await get().syncToDatabase()
      },

      updateQuantity: async (id, quantity) => {
        if (quantity < 1) {
          get().removeItem(id)
          return
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.min(quantity, item.maxQuantity) }
              : item
          ),
        }))

        // Sync to database
        await get().syncToDatabase()
      },

      clearCart: async () => {
        set({ items: [] })
        await get().syncToDatabase()
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }))
      },

      setCartOpen: (open) => {
        set({ isOpen: open })
      },

      syncToDatabase: async () => {
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()

          if (!user) return // Only sync for logged-in users

          set({ isSyncing: true })

          const items = get().items

          // Delete all existing cart items for this user
          await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id)

          // Insert current cart items
          if (items.length > 0) {
            const cartItems = items.map((item) => ({
              user_id: user.id,
              product_id: item.productId,
              quantity: item.quantity,
              size: item.size || null,
              color: item.color || null,
            }))

            await supabase.from('cart_items').insert(cartItems)
          }

          set({ isSyncing: false })
        } catch (error) {
          console.error('Error syncing cart to database:', error)
          set({ isSyncing: false })
        }
      },

      loadFromDatabase: async () => {
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()

          if (!user) return // Only load for logged-in users

          const { data: cartItems, error } = await supabase
            .from('cart_items')
            .select(`
              *,
              products (
                id,
                name,
                price,
                sale_price,
                images,
                stock_quantity
              )
            `)
            .eq('user_id', user.id)

          if (error) throw error

          if (cartItems && cartItems.length > 0) {
            const items: CartItem[] = cartItems.map((item: any) => ({
              id: `${item.id}`,
              productId: item.product_id,
              name: item.products.name,
              price: item.products.sale_price || item.products.price,
              quantity: item.quantity,
              image: item.products.images?.[0] || '',
              size: item.size,
              color: item.color,
              maxQuantity: item.products.stock_quantity || 99,
            }))

            // Merge with existing cart (prefer database version)
            const existingItems = get().items
            const mergedItems = [...items]

            // Add any items from localStorage that aren't in the database
            existingItems.forEach((localItem) => {
              const existsInDb = items.some(
                (dbItem) =>
                  dbItem.productId === localItem.productId &&
                  dbItem.size === localItem.size &&
                  dbItem.color === localItem.color
              )
              if (!existsInDb) {
                mergedItems.push(localItem)
              }
            })

            set({ items: mergedItems })

            // Sync the merged cart back to database
            await get().syncToDatabase()
          }
        } catch (error) {
          console.error('Error loading cart from database:', error)
        }
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          // Validate price before calculating
          const price = typeof item.price === 'number' && !isNaN(item.price) ? item.price : 0
          return total + price * item.quantity
        }, 0)
      },

      getItem: (id) => {
        return get().items.find((item) => item.id === id)
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        // Validate and clean up cart items after rehydration
        if (state && state.items) {
          state.items = state.items.filter((item) => {
            // Remove items with invalid prices
            const hasValidPrice = typeof item.price === 'number' && !isNaN(item.price) && item.price > 0
            const hasValidQuantity = typeof item.quantity === 'number' && item.quantity > 0
            const hasValidData = item.productId && item.name

            if (!hasValidPrice || !hasValidQuantity || !hasValidData) {
              console.warn('Removing invalid cart item:', item)
              return false
            }
            return true
          })
        }
      },
    }
  )
)
