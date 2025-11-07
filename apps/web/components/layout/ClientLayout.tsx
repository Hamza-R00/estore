'use client'

import { Toaster } from 'react-hot-toast'
import { CartSidebar } from '../cart/CartSidebar'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CartSidebar />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#000',
            color: '#fff',
            fontWeight: 'bold',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </>
  )
}
