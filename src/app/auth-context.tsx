import { createContext, useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { User } from '../services/auth'
import { getCurrentUser, loginRequest, logoutRequest } from '../services/auth'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const publicPaths = ['/', '/register']
    if (publicPaths.includes(location.pathname)) {
      setLoading(false)
      return
    }
    getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [location.pathname])

  async function login(email: string, password: string) {
    await loginRequest({ email, password })
    const me = await getCurrentUser()
    setUser(me)
  }

  async function logout() {
    await logoutRequest()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}


