import { requestApi } from './api'
export { ApiError as ApplicationApiError } from './api'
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
function requestApplications(init: RequestInit, path = ''): Promise<unknown> {
  return requestApi('/applications' + path, init)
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
