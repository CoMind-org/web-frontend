import type { Project } from '../components/ProjectCard'

export type ApplicationResponse = {
  application_id: string
  name: string
  description: string | null
  status: number
  plan_ids: string[]
  created_at: string
  updated_at: string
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
function timestamp(value: string): string {
  // The list response omits the UTC suffix used by the create response.
  const normalized = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?$/.test(value) ? `${value}Z` : value
  const date = new Date(normalized)
  if (!Number.isFinite(date.getTime())) throw new Error('The service returned an invalid application timestamp.')
  return date.toISOString()
}
export function mapApplication(body: unknown): Project {
  if (!body || typeof body !== 'object') throw new Error('The service returned an invalid application response.')
  const application = body as Partial<ApplicationResponse>
  if (typeof application.application_id !== 'string' || !application.application_id || typeof application.name !== 'string' || !application.name || !(typeof application.description === 'string' || application.description === null) || typeof application.status !== 'number' || !Number.isFinite(application.status) || !Array.isArray(application.plan_ids) || !application.plan_ids.every(id => typeof id === 'string') || typeof application.created_at !== 'string' || typeof application.updated_at !== 'string') throw new Error('The service returned an invalid application response.')
  const createdAt = timestamp(application.created_at), updatedAt = timestamp(application.updated_at)
  const age = Math.max(0, Date.now() - Date.parse(updatedAt))
  const minutes = Math.floor(age / 60000), hours = Math.floor(age / 3600000), days = Math.floor(age / 86400000)
  return {
    id: application.application_id, name: application.name, description: application.description || '',
    createdAt, updatedAt, apiStatus: application.status, planIds: application.plan_ids,
    status: 'Draft',
    lastActive: minutes < 1 ? 'Just now' : hours < 1 ? `${minutes}m ago` : days < 1 ? `${hours}h ago` : days === 1 ? 'Yesterday' : `${days} days ago`,
    stack: 'Full-stack web app', color: 'accent',
  }
}
export class ApplicationApiError extends Error {
  status: number
  constructor(message: string, status: number) { super(message); this.name = 'ApplicationApiError'; this.status = status }
}
async function requestApplications(init: RequestInit, path = ''): Promise<unknown> {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL || 'https://comind-backend-fwdcgyatg6amevcz.southeastasia-01.azurewebsites.net/api').replace(/\/$/, '')
  const timeout = AbortSignal.timeout(30000)
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout
  let response: Response
  try { response = await fetch(`${baseUrl}/applications${path}`, { ...init, signal }) }
  catch (error) {
    if (init.signal?.aborted) throw error
    if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) throw new Error('The request timed out. Please refresh your applications before trying again.')
    throw new Error('Unable to reach the application service. Check that the backend is running and try again.')
  }
  const body: unknown = await response.json().catch(() => null)
  if (!response.ok) throw new ApplicationApiError(errorMessage(body) || `Application request failed (${response.status}). Please try again.`, response.status)
  return body
}
export async function createApplication(name: string, description: string): Promise<Project> {
  return mapApplication(await requestApplications({ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ name:name.trim(), description:description.trim() }) }))
}
export async function getApplications(signal?: AbortSignal): Promise<Project[]> {
  const body = await requestApplications({ method:'GET', headers:{ Accept:'application/json' }, signal })
  if (!Array.isArray(body)) throw new Error('The service returned an invalid applications list.')
  return body.map(mapApplication)
}


export async function getApplication(id: string, signal?: AbortSignal): Promise<Project> {
  if (!id.trim()) throw new Error('An application ID is required.')
  const project = mapApplication(await requestApplications({ method:'GET', headers:{ Accept:'application/json' }, signal }, '/' + encodeURIComponent(id)))
  if (project.id !== id) throw new Error('The service returned a different application than requested.')
  return project
}
export async function updateApplication(id: string, name: string, description: string): Promise<Project> {
  if (!id.trim()) throw new Error('An application ID is required.')
  if (!name.trim()) throw new Error('Enter a project name.')
  const project = mapApplication(await requestApplications({
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name.trim(), description: description.trim() }),
  }, '/' + encodeURIComponent(id)))
  if (project.id !== id) throw new Error('The service returned a different application than requested.')
  return project
}
export async function deleteApplication(id: string): Promise<void> {
  if (!id.trim()) throw new Error('An application ID is required.')
  await requestApplications({ method: 'DELETE' }, '/' + encodeURIComponent(id))
}
