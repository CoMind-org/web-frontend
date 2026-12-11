import { requestApi } from './api'
export type PlanJobStatus = 'queued' | 'running' | 'succeeded' | 'failed' | 'cancelled'
export type PlanJob = { plan_id: string; job_id: string; version: number; kind: string; status: PlanJobStatus; error: string | null }
export type GeneratedPlan = { plan_id: string; application_id: string; user_prompt: string; version: number; status: string; current_plan: Record<string, unknown>; created_at?: string; updated_at?: string }
export function parsePlanJob(body: unknown, expectedId?: string): PlanJob {
  if (!body || typeof body !== 'object') throw new Error('The backend returned an invalid plan job.')
  const job = body as Record<string, unknown>
  if (typeof job.plan_id !== 'string' || !job.plan_id || typeof job.job_id !== 'string' || typeof job.version !== 'number' || typeof job.kind !== 'string' || !['queued','running','succeeded','failed','cancelled'].includes(String(job.status)) || expectedId && job.plan_id !== expectedId) throw new Error('The backend returned an invalid plan job.')
  return { plan_id:job.plan_id, job_id:job.job_id, version:job.version, kind:job.kind, status:job.status as PlanJobStatus, error:job.error == null ? null : typeof job.error === 'string' ? job.error : JSON.stringify(job.error) }
}
export async function createPlan(applicationId: string, prompt: string): Promise<PlanJob> {
  if (!applicationId.trim() || !prompt.trim()) throw new Error('Describe what you want to build before generating a plan.')
  return parsePlanJob(await requestApi('/create/plan', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({application_id:applicationId,user_prompt:prompt.trim()}) }))
}
export async function getPlanJob(planId: string, signal?: AbortSignal): Promise<PlanJob> {
  return parsePlanJob(await requestApi(`/plans/${encodeURIComponent(planId)}/job`,{method:'GET',signal}),planId)
}
export async function getPlan(planId: string, applicationId: string, signal?: AbortSignal): Promise<GeneratedPlan> {
  const body = await requestApi(`/plans/${encodeURIComponent(planId)}`,{method:'GET',signal})
  if (!body || typeof body !== 'object') throw new Error('The backend returned an invalid generated plan.')
  const plan = body as Record<string, unknown>
  if (plan.plan_id !== planId || plan.application_id !== applicationId || typeof plan.version !== 'number' || typeof plan.status !== 'string' || typeof plan.user_prompt !== 'string' || !plan.current_plan || typeof plan.current_plan !== 'object' || Array.isArray(plan.current_plan)) throw new Error('The backend returned an invalid generated plan.')
  return plan as unknown as GeneratedPlan
}
