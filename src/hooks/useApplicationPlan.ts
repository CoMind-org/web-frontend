import { useEffect, useRef, useState } from 'react'
import { createPlan, getPlan, getPlanJob } from '../services/plans'
import type { GeneratedPlan, PlanJob } from '../services/plans'
function storedPlanId(applicationId: string): string {
  try { const saved = localStorage.getItem(`comind-plan-${applicationId}`); return saved || '' } catch { return '' }
}
export function useApplicationPlan(applicationId: string, initialIds: string[] = []) {
  const [planId, setPlanId] = useState(() => storedPlanId(applicationId) || initialIds.at(-1) || '')
  const [job, setJob] = useState<PlanJob | null>(null)
  const [plan, setPlan] = useState<GeneratedPlan | null>(null)
  const [creating, setCreating] = useState(false)
  const [loading, setLoading] = useState(() => !!planId)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  const posting = useRef(false)
  const mounted = useRef(false)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])
  useEffect(() => {
    if (!planId) return
    const controller = new AbortController()
    let timer: ReturnType<typeof setTimeout> | undefined
    async function poll() {
      try {
        const next = await getPlanJob(planId, controller.signal)
        if (controller.signal.aborted) return
        setJob(next)
        if (next.status === 'queued' || next.status === 'running') {
          setLoading(false)
          timer = setTimeout(() => { void poll() }, 2500)
        } else if (next.status === 'succeeded') {
          const generated = await getPlan(planId, applicationId, controller.signal)
          if (!controller.signal.aborted) { setPlan(generated); setLoading(false) }
        } else { setError(next.error || (next.status === 'cancelled' ? 'Plan generation was cancelled.' : 'Plan generation failed.')); setLoading(false) }
      } catch (failure) {
        if (!controller.signal.aborted) { setError(failure instanceof Error ? failure.message : 'Unable to check the plan status.'); setLoading(false) }
      }
    }
    void poll()
    return () => { controller.abort(); clearTimeout(timer) }
  }, [applicationId, planId, revision])
  function selectPlan(id: string) {
    setPlanId(id); setPlan(null); setJob(null); setError(''); setLoading(true); setRevision(value => value + 1)
    try { localStorage.setItem(`comind-plan-${applicationId}`,id) } catch { /* Server plan IDs remain available on the application. */ }
  }
  async function generate(prompt: string): Promise<PlanJob | null> {
    if (posting.current || job && ['queued','running'].includes(job.status) && !error) return null
    posting.current = true; setCreating(true); setError('')
    try {
      const accepted = await createPlan(applicationId,prompt)
      try { localStorage.setItem(`comind-plan-${applicationId}`,accepted.plan_id) } catch { /* The application also stores the server plan ID. */ }
      if (mounted.current) { setPlanId(accepted.plan_id); setPlan(null); setJob(accepted); setLoading(true); setRevision(value => value + 1) }
      return accepted
    } catch (failure) {
      if (mounted.current) setError(failure instanceof Error ? failure.message : 'Unable to start plan generation.')
      return null
    } finally { posting.current = false; if (mounted.current) setCreating(false) }
  }
  function refresh() { if (!planId) return; setError(''); setLoading(true); setRevision(value => value + 1) }
  return { planId, job, plan, creating, loading, error, generate, selectPlan, refresh, busy:creating || loading || !!job && ['queued','running'].includes(job.status) }
}
