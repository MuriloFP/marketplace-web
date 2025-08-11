import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './root-layout'
import { Suspense } from 'react'
import { AuthProvider } from './auth-context'
import { ProtectedRoute } from './ProtectedRoute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthProvider>
        <RootLayout />
      </AuthProvider>
    ),
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('../pages/Login')).default }),
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'dashboard',
            lazy: async () => ({ Component: (await import('../pages/Dashboard')).default }),
          },
          {
            path: 'products',
            lazy: async () => ({ Component: (await import('../pages/ProductsList')).default }),
          },
          {
            path: 'products/new',
            lazy: async () => ({ Component: (await import('../pages/ProductForm')).default }),
          },
          {
            path: 'products/:id',
            lazy: async () => ({ Component: (await import('../pages/ProductForm')).default }),
          },
        ],
      },
      {
        path: 'register',
        lazy: async () => ({ Component: (await import('../pages/Register')).default }),
      },
    ],
  },
])


