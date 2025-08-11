import { api } from '../lib/api'

export interface Product {
  id: string
  title: string
  description: string
  priceInCents: number
  category: string
  // API uses 'available' | 'sold' | 'cancelled'
  status: 'available' | 'sold' | 'cancelled'
  imageUrl?: string
}

export async function listProducts(params: { q?: string; status?: 'available' | 'sold' | 'cancelled' } = {}): Promise<Product[]> {
  const search = params.q
  const status = params.status
  const { data } = await api.get<{ products: Array<{ id: string; title: string; description: string; priceInCents: number; status: Product['status']; category: { title: string }; attachments: Array<{ url: string }> }> }>('/products/me', {
    params: {
      search: search || undefined,
      status,
    },
  })
  return data.products.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    priceInCents: p.priceInCents,
    status: p.status,
    category: p.category.title,
    imageUrl: p.attachments[0]?.url,
  }))
}

export async function createProduct(payload: Omit<Product, 'id'>): Promise<Product> {
  const { data } = await api.post<Product>('/products', payload)
  return data
}

export async function updateProduct(id: string, payload: Partial<Omit<Product, 'id'>>): Promise<Product> {
  const { data } = await api.put<Product>(`/products/${id}`, payload)
  return data
}

export async function markProductStatus(id: string, status: Product['status']): Promise<void> {
  await api.patch(`/products/${id}/status`, { status })
}


