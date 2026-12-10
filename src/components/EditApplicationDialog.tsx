import { useRef, useState } from 'react'
import { Check, LoaderCircle, Pencil, X } from 'lucide-react'
import type { Project } from './ProjectCard'
import { updateApplication } from '../services/applications'

export default function EditApplicationDialog({ project, onSaved }: { project: Project; onSaved: (project: Project) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const busy = useRef(false)
  const [name, setName] = useState(project.name)
  const [description, setDescription] = useState(project.description)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  function open() { setName(project.name); setDescription(project.description); setError(''); dialog.current?.showModal() }
  async function save() {
    if (busy.current) return
    if (!name.trim()) { setError('Enter a project name.'); return }
    busy.current = true; setSaving(true); setError('')
    try {
      const updated = await updateApplication(project.id, name, description)
      onSaved(updated); dialog.current?.close()
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Unable to update the application. Please try again.')
    } finally { busy.current = false; setSaving(false) }
  }
  return <><button className="secondary-action" onClick={open}><Pencil size={15} />Edit application</button><dialog className="modal create-dialog" ref={dialog} aria-labelledby="edit-application-title" onCancel={event => { if (saving) event.preventDefault() }}><button className="modal-close" aria-label="Close application editor" disabled={saving} onClick={() => dialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Pencil size={25} /></span><h2 id="edit-application-title">Edit application</h2><form action={save} aria-busy={saving}><p>Update your project details.</p><label>Project name<input name="name" value={name} onChange={event => setName(event.target.value)} maxLength={60} required disabled={saving} /></label><label>Description (optional)<textarea name="description" value={description} onChange={event => setDescription(event.target.value)} maxLength={3000} disabled={saving} /></label>{error && <p role="alert">{error}</p>}<div className="edit-application-actions"><button className="secondary-action" type="button" disabled={saving} onClick={() => dialog.current?.close()}>Cancel</button><button className="primary-button" type="submit" disabled={saving}>{saving ? <><LoaderCircle size={15} className="loading-spinner" />Saving...</> : <><Check size={15} />Save changes</>}</button></div></form></dialog></>
}
