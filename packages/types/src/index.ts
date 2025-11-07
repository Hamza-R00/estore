// Database Types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User
        Insert: Omit<User, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<User, 'id' | 'created_at'>>
      }
      products: {
        Row: Product
        Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Product, 'id' | 'created_at'>>
      }
      categories: {
        Row: Category
        Insert: Omit<Category, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Category, 'id' | 'created_at'>>
      }
      orders: {
        Row: Order
        Insert: Omit<Order, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Order, 'id' | 'created_at'>>
      }
      order_items: {
        Row: OrderItem
        Insert: Omit<OrderItem, 'id' | 'created_at'>
        Update: Partial<Omit<OrderItem, 'id' | 'created_at'>>
      }
      cart_items: {
        Row: CartItem
        Insert: Omit<CartItem, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<CartItem, 'id' | 'created_at'>>
      }
      reviews: {
        Row: Review
        Insert: Omit<Review, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Review, 'id' | 'created_at'>>
      }
      wishlist_items: {
        Row: WishlistItem
        Insert: Omit<WishlistItem, 'id' | 'created_at'>
        Update: Partial<Omit<WishlistItem, 'id' | 'created_at'>>
      }
      loyalty_points: {
        Row: LoyaltyPoints
        Insert: Omit<LoyaltyPoints, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<LoyaltyPoints, 'id' | 'created_at'>>
      }
    }
  }
}

// Core Entity Types
export interface User {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: 'customer' | 'admin'
  created_at: string
  updated_at: string
}

export interface UserProfile extends User {
  height?: number
  weight?: number
  fit_preference?: 'tight' | 'regular' | 'loose'
  loyalty_tier?: 'bronze' | 'silver' | 'gold'
  loyalty_points?: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  sale_price: number | null
  category_id: string
  sku: string
  stock_quantity: number
  images: string[]
  sizes: string[]
  colors: string[]
  is_active: boolean
  is_featured: boolean
  metadata: Record<string, any>
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  parent_id: string | null
  image_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  order_number: string
  status: OrderStatus
  payment_status: PaymentStatus
  total_amount: number
  subtotal: number
  tax: number
  shipping: number
  discount: number
  shipping_address: Address
  billing_address: Address
  payment_method: string
  stripe_payment_intent_id: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded'

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  size: string | null
  color: string | null
  created_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  size: string | null
  color: string | null
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  product_id: string
  user_id: string
  rating: number
  title: string
  comment: string
  is_verified_purchase: boolean
  is_approved: boolean
  helpful_count: number
  created_at: string
  updated_at: string
}

export interface WishlistItem {
  id: string
  user_id: string
  product_id: string
  created_at: string
}

export interface LoyaltyPoints {
  id: string
  user_id: string
  points: number
  tier: 'bronze' | 'silver' | 'gold'
  lifetime_spend: number
  created_at: string
  updated_at: string
}

export interface Address {
  street: string
  city: string
  state: string
  postal_code: string
  country: string
}

// API Response Types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    per_page: number
    total: number
    total_pages: number
  }
}

// AI Types
export interface SizeRecommendation {
  recommended_size: string
  confidence: number
  reasoning: string
  alternative_sizes: string[]
}

export interface ProductRecommendation {
  product_id: string
  score: number
  reason: string
}

// Cart Types
export interface CartState {
  items: (CartItem & { product: Product })[]
  total: number
  itemCount: number
}

// Notification Types
export type NotificationType = 'email' | 'sms' | 'push' | 'whatsapp'

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  created_at: string
}

// Analytics Types
export interface AnalyticsMetrics {
  total_revenue: number
  total_orders: number
  total_customers: number
  avg_order_value: number
  conversion_rate: number
  cart_abandonment_rate: number
}

export interface ProductMetrics {
  product_id: string
  views: number
  add_to_cart_rate: number
  conversion_rate: number
  revenue: number
}

// Discount Types
export interface Discount {
  id: string
  code: string
  type: 'percentage' | 'fixed' | 'free_shipping'
  value: number
  min_purchase: number | null
  max_uses: number | null
  uses_count: number
  starts_at: string
  expires_at: string
  is_active: boolean
  created_at: string
}
