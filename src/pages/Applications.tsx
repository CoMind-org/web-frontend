import Dropdown from '../components/Dropdown'
import ValueSkeleton, { ApplicationCardSkeleton } from '../components/ValueSkeleton'
import { workspacePath } from '../routes/workspace'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Github, Plus, PlusCircle, Search, Sparkles, LoaderCircle, RefreshCw, AlertCircle, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ProjectCard from '../components/ProjectCard'
import type { Project } from '../components/ProjectCard'
import { createApplication, getApplications } from '../services/applications'
import { getProjects, saveProjects, templates } from './projectData'

export default function Applications() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [reload, setReload] = useState(0)
  const template = templates.find(t => t.name === params.get('template'))
  const [projectName, setProjectName] = useState('')
  const [creating, setCreating] = useState(false)
  const creatingRef = useRef(false)
  const listRequest = useRef<AbortController | null>(null)
  const [description, setDescription] = useState(template?.idea || '')
  const [query, setQuery] = useState(params.get('search') || '')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('updated')
  const [error, setError] = useState('')
  const [importError, setImportError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const importDialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (template) dialog.current?.showModal() }, [template])
  useEffect(() => {
    const controller = new AbortController()
    listRequest.current = controller
    getApplications(controller.signal).then(serverProjects => {
      if (controller.signal.aborted) return
      const localRepositories = getProjects().filter(project => project.repositoryUrl && !project.example && project.apiStatus === undefined && !serverProjects.some(item => item.id === project.id))
      const next = [...serverProjects, ...localRepositories]
      saveProjects(next); setProjects(next); setLoadError('')
    }).catch(error => {
      if (!controller.signal.aborted) setLoadError(error instanceof Error ? error.message : 'Unable to load applications.')
    }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [reload])
  function refreshApplications() { setLoading(true); setLoadError(''); setReload(value => value + 1) }
  const visible = projects.filter(p => `${p.name} ${p.description} ${p.technologies?.join(' ') || p.stack}`.toLowerCase().includes(query.trim().toLowerCase()) && (filter === 'all' || p.status === filter)).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (Date.parse(b.updatedAt || b.createdAt || '') || 0) - (Date.parse(a.updatedAt || a.createdAt || '') || 0))
  const filters = [{ value: 'all', label: 'All Apps', count: projects.length }, { value: 'Deployed', label: 'Deployed', count: projects.filter(p => p.status === 'Deployed').length }, { value: 'Building', label: 'In Development', count: projects.filter(p => p.status === 'Building').length }, { value: 'Ready', label: 'Ready for Review', count: projects.filter(p => p.status === 'Ready').length }, ...(projects.some(p => p.status === 'Draft') ? [{ value: 'Draft', label: 'Drafts', count: projects.filter(p => p.status === 'Draft').length }] : [])]
  function save(project: Project) {
    const next = [project, ...projects]
    try { localStorage.setItem('comind-projects', JSON.stringify(next)) }
    catch { return false }
    setProjects(next); return true
  }
  async function create() {
    if (creatingRef.current) return
    if (!projectName.trim()) { setError('Enter a project name.'); return }
    creatingRef.current = true; setCreating(true); setError('')
    try {
      const project = await createApplication(projectName, description)
      listRequest.current?.abort(); setLoading(false)
      const next = [project, ...getProjects().filter(p => !p.example && p.id !== project.id)]
      saveProjects(next); setProjects(next)
      dialog.current?.close(); navigate('/projects/' + encodeURIComponent(project.id))
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to create the application. Please try again.')
    } finally { creatingRef.current = false; setCreating(false) }
  }
  function importRepository(data: FormData) {
    let url: URL
    try { url = new URL(String(data.get('repository')).trim()) } catch { setImportError('Enter a valid repository URL.'); return }
    const parts = url.pathname.split('/').filter(Boolean)
    if (url.protocol !== 'https:' || url.username || url.password || !['github.com', 'gitlab.com', 'bitbucket.org'].includes(url.hostname) || parts.length !== 2) { setImportError('Use an HTTPS repository URL from GitHub, GitLab, or Bitbucket, such as https://github.com/owner/repository.'); return }
    url.hash = ''; url.search = ''
    const name = String(data.get('name')).trim() || parts[1].replace(/\.git$/, '')
    const now = new Date().toISOString()
    const project: Project = { id: crypto.randomUUID(), name, description: `Application linked to ${url.href}. Source import and analysis await a repository service connection.`, createdAt: now, updatedAt: now, lastActive: 'Just now', status: 'Draft', stack: 'Repository project', color: 'accent', repositoryUrl: url.href }
    if (!save(project)) { setImportError('Unable to save. Check your browser storage and try again.'); return }
    importDialog.current?.close(); navigate(workspacePath(project.id, 'Code'))
  }
  function openCreate() { setError(''); dialog.current?.showModal() }
  return <div className="app-shell applications-shell"><Sidebar /><div className="main-shell"><Navbar /><main className="applications-page"><header className="applications-page-heading"><h1>Applications</h1><p>Manage, test, and deploy software built by your multi-agent teams</p></header>
    <div className="applications-controls"><div className="application-filters" aria-label="Filter applications by status">{filters.map(f => <button key={f.value} className={filter === f.value ? 'selected' : ''} aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>{f.label} <span>{loading ? <ValueSkeleton width="20px" /> : loadError && !projects.length ? '?' : `(${f.count})`}</span></button>)}</div><label className="application-search"><Search size={15} /><input aria-label="Filter applications" value={query} onChange={e => setQuery(e.target.value)} placeholder="Filter applications..." /></label><label className="application-sort"><span>Sort by:</span><Dropdown value={sort} aria-label="Sort applications" onChange={e => setSort(e.target.value)}><option value="updated">Last updated</option><option value="name">Name A-Z</option></Dropdown></label><div className="applications-create-actions"><button className="secondary-action" aria-label="Refresh applications" disabled={loading || creating} onClick={refreshApplications}><RefreshCw size={15} className={loading ? 'loading-spinner' : ''} /></button><button className="primary-button" onClick={openCreate}><Plus size={15} />New Application</button><button className="secondary-action" onClick={() => { setImportError(''); importDialog.current?.showModal() }}><Github size={15} />Import Repo</button></div></div>
    {loadError && <div className="applications-load-error" role="alert"><AlertCircle size={20} /><div><h2>Unable to load applications</h2><p>{loadError}</p></div><button className="secondary-action" onClick={refreshApplications}>Try again</button></div>}
    {(!loadError || projects.length > 0) && <section className="applications-card-grid" aria-label="Applications" aria-busy={loading}>{loading && !projects.length ? [0, 1, 2].map(i => <ApplicationCardSkeleton key={i} />) : visible.map(project => <ProjectCard key={project.id} project={project} onOpen={tab => navigate(tab === 'Studio' ? `/agent-studio?project=${encodeURIComponent(project.id)}` : workspacePath(project.id, tab))} />)}{!query.trim() && filter === 'all' && <button className="create-application-card" onClick={openCreate}><PlusCircle size={29} strokeWidth={1.5} /><h2>Create New Multi-Agent Application</h2><p>Initialize a new agent team to build, test,<br />and deploy software</p></button>}</section>}{!loading && !loadError && !visible.length && <div className="applications-empty"><Search size={29} /><h2>{projects.length ? 'No applications found' : 'No applications yet'}</h2><p>{projects.length ? 'Try a different name or status, or start a new application.' : 'Create your first application to get started.'}</p><div><button className="secondary-action" onClick={() => { setQuery(''); setFilter('all') }}>Clear filters</button><button className="primary-button" onClick={openCreate}><Plus size={14} />New Application</button></div></div>}
  </main></div><dialog aria-labelledby="create-app-title" className="modal create-dialog" ref={dialog} onCancel={e => { if (creating) e.preventDefault() }}><button className="modal-close" aria-label="Close new application dialog" disabled={creating} onClick={() => dialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Sparkles size={25} /></span><h2 id="create-app-title">Create an application</h2><form action={create} aria-busy={creating}><p>Bring your vision into a collaborative development workspace.</p><label>Project name<input name="name" value={projectName} onChange={e => setProjectName(e.target.value)} disabled={creating} required maxLength={60} placeholder="e.g. My booking platform" /></label><label>Description (optional)<textarea name="description" disabled={creating} value={description} onChange={e => setDescription(e.target.value)} maxLength={3000} placeholder="Add a short description of your project..." /></label><p className="creation-note">Create your project to start planning and developing your application.</p>{error && <p role="alert">{error}</p>}<button className="primary-button" type="submit" disabled={creating}>{creating ? <><LoaderCircle size={15} className="loading-spinner" />Creating Application...</> : <>Create Application<ArrowRight size={15} /></>}</button></form></dialog>
  <dialog aria-labelledby="import-repository-title" className="modal create-dialog" ref={importDialog}><button className="modal-close" aria-label="Close repository import dialog" onClick={() => importDialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Github size={25} /></span><h2 id="import-repository-title">Import a repository</h2><form action={importRepository}><p>Link an existing source repository to a new application workspace.</p><label>Repository URL<input type="url" name="repository" required maxLength={500} placeholder="https://github.com/owner/repository" /></label><label>Application name (optional)<input name="name" maxLength={60} placeholder="Use the repository name" /></label><p className="creation-note">This saves a repository reference locally. Cloning, code analysis, and private repository access require a connected Git provider.</p>{importError && <p role="alert">{importError}</p>}<button className="primary-button" type="submit"><Github size={15} />Link Repository</button></form></dialog></div>
}
