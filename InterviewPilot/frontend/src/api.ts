const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

export async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`)
  if (!response.ok) throw new Error(`Request failed: ${response.status}`)
  return response.json() as Promise<T>
}

export async function uploadResume(file: File) {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(`${API_BASE}/api/resumes`, { method: 'POST', body })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message ?? 'Resume upload failed')
  return data
}
