import { api } from '../lib/api'

export interface UploadResponse {
  url: string
}

export async function uploadImage(file: File): Promise<string> {
  const form = new FormData()
  form.append('files', file)
  const { data } = await api.post<{ urls: string[] }>('/attachments', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  const urls = (data as any).urls as string[]
  return urls?.[0] ?? ''
}


