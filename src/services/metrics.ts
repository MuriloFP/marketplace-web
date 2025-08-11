import { api } from '../lib/api'

export async function getSoldProductsCount(): Promise<number> {
  const { data } = await api.get<{ amount: number }>('/sellers/metrics/products/sold')
  return (data as any).amount ?? 0
}

export async function getAvailableProductsCount(): Promise<number> {
  const { data } = await api.get<{ amount: number }>('sellers/metrics/products/available')
  return (data as any).amount ?? 0
}

export async function getViewsCount(): Promise<number> {
  const { data } = await api.get<{ amount: number }>('/sellers/metrics/views')
  return (data as any).amount ?? 0
}

export interface ViewsPerDayItem {
  date: string
  amount: number
}

export async function getViewsPerDay(): Promise<ViewsPerDayItem[]> {
  const { data } = await api.get<{ viewsPerDay: ViewsPerDayItem[] }>('/sellers/metrics/views/days')
  const arr = (data as any).viewsPerDay ?? []
  return arr
}


