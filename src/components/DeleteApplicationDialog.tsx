import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoaderCircle, Trash2, X } from 'lucide-react'
import type { Project } from './ProjectCard'
import { deleteApplication } from '../services/applications'
import { getProjects, saveProjects } from '../pages/projectData'

export default function DeleteApplicationDialog({ project }: { project: Project }) {
  const navigate = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const busy = useRef(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  function open() { setError(''); dialog.current?.showModal() }
  async function confirmDelete() {
    if (busy.current) return
    busy.current = true; setDeleting(true); setError('')
    try {
      await deleteApplication(project.id)
      saveProjects(getProjects().filter(item => item.id !== project.id))
      for (const key of [`comind-brief-${project.id}`, `comind-agent-workflow-${project.id}`, `comind-plan-${project.id}`]) {
        try { localStorage.removeItem(key) } catch { /* Backend deletion succeeded even if browser cleanup is unavailable. */ }
      }
      dialog.current?.close()
      navigate('/projects', { replace: true })
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Unable to delete this application. Please try again.')
    } finally { busy.current = false; setDeleting(false) }
  }
  return <><button className="delete-application-button" onClick={open}><Trash2 size={15} />Delete application</button><dialog className="modal create-dialog" ref={dialog} aria-labelledby="delete-application-title" aria-describedby="delete-application-description" onCancel={event => { if (deleting) event.preventDefault() }}><button className="modal-close" aria-label="Close delete confirmation" disabled={deleting} onClick={() => dialog.current?.close()}><X size={20} /></button><span className="modal-icon delete-application-icon"><Trash2 size={25} /></span><h2 id="delete-application-title">Delete application?</h2><p id="delete-application-description">Delete <strong>{project.name}</strong>? This cannot be undone. The application's locally saved brief and workflow will also be removed.</p>{error && <p role="alert">{error}</p>}<div className="delete-application-actions"><button className="secondary-action" autoFocus disabled={deleting} onClick={() => dialog.current?.close()}>Cancel</button><button className="delete-application-button confirm-delete" disabled={deleting} onClick={confirmDelete}>{deleting ? <><LoaderCircle size={15} className="loading-spinner" />Deleting...</> : <><Trash2 size={15} />Delete application</>}</button></div></dialog></>
}
