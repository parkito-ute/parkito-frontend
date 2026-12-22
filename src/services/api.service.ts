import { API_URL } from '../config/api.config'
import type { ApiStatus } from '../types/api.types'

export async function getApiStatus(
  signal?: AbortSignal
): Promise<ApiStatus> {
  const response = await fetch(API_URL, { signal })

  if (!response.ok) {
    throw new Error(`Error de la API: ${response.status}`)
  }

  return response.json()
}