import { api } from '../lib/api'

export interface User {
  id: string
  name: string
  email: string
}

export async function loginRequest(payload: { email: string; password: string }): Promise<void> {
  await api.post('/sellers/sessions', payload)
}

export async function logoutRequest(): Promise<void> {
  try {
    await api.post('/sign-out')
  } catch {
    // ignore
  }
}

export async function registerRequest(payload: { name: string; phone?: string; email: string; password: string; passwordConfirmation?: string; avatarId?: string | null }): Promise<void> {
  await api.post('/sellers', payload)
}

export async function getCurrentUser(): Promise<User> {
  const { data } = await api.get<{ seller: User }>('/sellers/me')
  return data.seller
}


