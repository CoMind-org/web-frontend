export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) { super(message); this.name = 'ApiError'; this.status = status }
}
function errorMessage(body: unknown): string | null {
  if (!body || typeof body !== 'object') return null
  const error = body as Record<string, unknown>
  if (typeof error.detail === 'string') return error.detail
  if (typeof error.message === 'string') return error.message
  if (Array.isArray(error.detail)) {
    const messages = error.detail.flatMap(item => item && typeof item.msg === 'string' ? [item.msg] : [])
    return messages.length ? messages.join('. ') : null
  }
  return null
}
export async function requestApi(path: string, init: RequestInit = {}): Promise<unknown> {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL || 'https://comind-backend-fwdcgyatg6amevcz.southeastasia-01.azurewebsites.net/api').replace(/\/$/, '')
  const timeout = AbortSignal.timeout(30000)
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout
  let response: Response
  try { response = await fetch(`${baseUrl}${path}`, { ...init, signal }) }
  catch (error) {
    if (init.signal?.aborted) throw error
    if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) throw new Error('The request timed out. Refresh the current status before trying again.')
    throw new Error('Unable to reach the backend service. Check your connection and try again.')
  }
  const body: unknown = await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(errorMessage(body) || `Request failed (${response.status}). Please try again.`, response.status)
  return body
}
