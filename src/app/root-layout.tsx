import { Outlet } from 'react-router-dom'
import { useAuth } from './auth-context'

export function RootLayout() {
  const { user } = useAuth()
  return (
    <div className="min-h-dvh bg-base-background text-grayscale-500">
      <Outlet />
    </div>
  )
}


