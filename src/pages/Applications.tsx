import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Github, Plus, PlusCircle, Search, Sparkles, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ProjectCard from '../components/ProjectCard'
import type { Project } from '../components/ProjectCard'
import { getProjects, templates } from './projectData'

export default function Applications() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [projects, setProjects] = useState(getProjects)
  const template = templates.find(t => t.name === params.get('template'))
  const [idea, setIdea] = useState(template?.idea || '')
  const [query, setQuery] = useState(params.get('search') || '')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('updated')
  const [error, setError] = useState('')
  const [importError, setImportError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const importDialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (template) dialog.current?.showModal() }, [template])
  const visible = projects.filter(p => `${p.name} ${p.description} ${p.technologies?.join(' ') || p.stack}`.toLowerCase().includes(query.trim().toLowerCase()) && (filter === 'all' || p.status === filter)).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (Date.parse(b.updatedAt || b.createdAt || '') || 0) - (Date.parse(a.updatedAt || a.createdAt || '') || 0))
  const filters = [{ value: 'all', label: 'All Apps', count: projects.length }, { value: 'Deployed', label: 'Deployed', count: projects.filter(p => p.status === 'Deployed').length }, { value: 'Building', label: 'In Development', count: projects.filter(p => p.status === 'Building').length }, { value: 'Ready', label: 'Ready for Review', count: projects.filter(p => p.status === 'Ready').length }, ...(projects.some(p => p.status === 'Draft') ? [{ value: 'Draft', label: 'Drafts', count: projects.filter(p => p.status === 'Draft').length }] : [])]
  function save(project: Project) {
    const next = [project, ...projects]
    try { localStorage.setItem('comind-projects', JSON.stringify(next)) }
    catch { return false }
    setProjects(next); return true
  }
  function create(data: FormData) {
    const name = String(data.get('name')).trim(), description = idea.trim()
    if (!name || !description) { setError('Add an application name and describe your idea.'); return }
    const now = new Date().toISOString()
    const project: Project = { id: crypto.randomUUID(), createdAt: now, updatedAt: now, name, description, lastActive: 'Just now', status: 'Draft', stack: 'Full-stack web app', color: 'accent' }
    if (!save(project)) { setError('Unable to save. Check your browser storage and try again.'); return }
    dialog.current?.close(); navigate(`/projects/${project.id}`)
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
    importDialog.current?.close(); navigate(`/projects/${project.id}?tab=Code`)
  }
  function openCreate() { setError(''); dialog.current?.showModal() }
  return <div className="app-shell applications-shell"><Sidebar /><div className="main-shell"><Navbar /><main className="applications-page"><header className="applications-page-heading"><h1>Applications</h1><p>Manage, test, and deploy software built by your multi-agent teams</p></header>
    <div className="applications-controls"><div className="application-filters" aria-label="Filter applications by status">{filters.map(f => <button key={f.value} className={filter === f.value ? 'selected' : ''} aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>{f.label} <span>({f.count})</span></button>)}</div><label className="application-search"><Search size={15} /><input aria-label="Filter applications" value={query} onChange={e => setQuery(e.target.value)} placeholder="Filter applications..." /></label><label className="application-sort"><span>Sort by:</span><select value={sort} aria-label="Sort applications" onChange={e => setSort(e.target.value)}><option value="updated">Last updated</option><option value="name">Name A-Z</option></select></label><div className="applications-create-actions"><button className="primary-button" onClick={openCreate}><Plus size={15} />New Application</button><button className="secondary-action" onClick={() => { setImportError(''); importDialog.current?.showModal() }}><Github size={15} />Import Repo</button></div></div>
    <section className="applications-card-grid" aria-label="Applications">{visible.map(project => <ProjectCard key={project.id} project={project} onOpen={tab => navigate(tab === 'Studio' ? `/agent-studio?project=${encodeURIComponent(project.id)}` : `/projects/${project.id}${tab ? `?tab=${encodeURIComponent(tab)}` : ''}`)} />)}{!query.trim() && filter === 'all' && <button className="create-application-card" onClick={openCreate}><PlusCircle size={29} strokeWidth={1.5} /><h2>Create New Multi-Agent Application</h2><p>Initialize a new agent team to build, test,<br />and deploy software</p></button>}</section>{!visible.length && <div className="applications-empty"><Search size={29} /><h2>No applications found</h2><p>Try a different name or status, or start a new application.</p><div><button className="secondary-action" onClick={() => { setQuery(''); setFilter('all') }}>Clear filters</button><button className="primary-button" onClick={openCreate}><Plus size={14} />New Application</button></div></div>}
  </main></div><dialog aria-labelledby="create-app-title" className="modal create-dialog" ref={dialog}><button className="modal-close" aria-label="Close new application dialog" onClick={() => dialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Sparkles size={25} /></span><h2 id="create-app-title">Create an application</h2><form action={create}><p>Bring your vision into a collaborative development workspace.</p><label>Application name<input name="name" required maxLength={60} placeholder="e.g. My booking platform" /></label><label>Starting point<select value={templates.find(t => t.idea === idea)?.name || ''} onChange={e => { const chosen = templates.find(t => t.name === e.target.value); if (chosen) setIdea(chosen.idea) }}><option value="">Custom idea</option>{templates.map(t => <option key={t.name}>{t.name}</option>)}</select></label><label>Your idea<textarea value={idea} onChange={e => setIdea(e.target.value)} required maxLength={3000} placeholder="Describe your users, features, and application workflows..." /></label><p className="creation-note">Saves a local project brief. Live AI generation and deployment require connected services.</p>{error && <p role="alert">{error}</p>}<button className="primary-button" type="submit">Create Application<ArrowRight size={15} /></button></form></dialog>
  <dialog aria-labelledby="import-repository-title" className="modal create-dialog" ref={importDialog}><button className="modal-close" aria-label="Close repository import dialog" onClick={() => importDialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Github size={25} /></span><h2 id="import-repository-title">Import a repository</h2><form action={importRepository}><p>Link an existing source repository to a new application workspace.</p><label>Repository URL<input type="url" name="repository" required maxLength={500} placeholder="https://github.com/owner/repository" /></label><label>Application name (optional)<input name="name" maxLength={60} placeholder="Use the repository name" /></label><p className="creation-note">This saves a repository reference locally. Cloning, code analysis, and private repository access require a connected Git provider.</p>{importError && <p role="alert">{importError}</p>}<button className="primary-button" type="submit"><Github size={15} />Link Repository</button></form></dialog></div>
}
