import { useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Blocks, LayoutGrid, List, Plus, Search, Sparkles, X, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ProjectCard from '../components/ProjectCard';
import type { Project } from '../components/ProjectCard';
import { getProjects, templates } from './projectData';
export default function Applications() {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const [projects, setProjects] = useState(getProjects);
    const [idea, setIdea] = useState(templates.find(t => t.name === params.get('template'))?.idea || '');
    const [query, setQuery] = useState(params.get('search') || '');
    const [filter, setFilter] = useState('All applications');
    const [sort, setSort] = useState('Recent');
    const [list, setList] = useState(false);
    const [error, setError] = useState('');
    const dialog = useRef<HTMLDialogElement>(null);
    const visible = projects.filter(p => `${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase()) && (filter === 'All applications' || p.status === filter)).sort((a, b) => sort === 'Name' ? a.name.localeCompare(b.name) : 0);
    function create(data: FormData) {
        const name = String(data.get('name')).trim();
        const description = String(data.get('idea')).trim();
        if (!name || !description) {
            setError('Add an application name and describe your idea.');
            return;
        }
        const project: Project = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), name, description, lastActive: 'Just now', status: 'Draft', stack: 'Full-stack web app', color: 'accent' };
        try {
            localStorage.setItem('comind-projects', JSON.stringify([project, ...projects]));
        }
        catch {
            setError('Unable to save. Please check your browser storage and try again.');
            return;
        }
        setProjects([project, ...projects]);
        dialog.current?.close();
        navigate(`/projects/${project.id}`);
    }
    function openCreate() { setError(''); dialog.current?.showModal(); }
    return <div className="app-shell"><Sidebar /><div className="main-shell"><Navbar /><main className="main-content">
    <div className="page-heading"><div><span className="eyebrow">YOUR APPLICATION STUDIO</span><h1>Your applications<span>.</span></h1><p>Your idea. Your vision. Your software. What will you create today?</p></div><button className="primary-button" onClick={openCreate} aria-label="New application"><Plus size={17}/>New application</button></div>
    <section className="idea-composer" aria-labelledby="idea-title"><div className="composer-heading"><span className="modal-icon"><Sparkles size={22}/></span><div><h2 id="idea-title">Describe it. Let's bring it to life.</h2><p>An entire software development team, one conversation away.</p></div></div><form onSubmit={e => { e.preventDefault(); openCreate(); }}><label className="sr-only" htmlFor="app-idea">Describe your application idea</label><textarea id="app-idea" value={idea} onChange={e => setIdea(e.target.value)} maxLength={3000} placeholder="I want to build a booking platform where customers can discover services, book appointments, and manage their reservations..."/><div className="composer-footer"><span><Blocks size={14}/>Frontend, backend, and everything in between</span><button className="primary-button" type="submit">Create application<ArrowRight size={16}/></button></div></form><div className="idea-suggestions"><span>Need a starting point?</span>{templates.slice(0, 3).map(t => <button key={t.name} onClick={() => setIdea(t.idea)}>{t.name}<ArrowUpRight size={12}/></button>)}</div></section>
    <div className="lifecycle-strip" aria-label="Application development lifecycle">{['Plan', 'Design', 'Develop', 'Test', 'Deploy', 'Evolve'].map((step, i) => <span key={step}><small>0{i + 1}</small>{step}{i < 5 && <ArrowRight size={12}/>}</span>)}</div>
    <section id="projects"><div className="section-heading"><div><h2>Your applications<span>{projects.length}</span></h2><p>Build, review, and continuously improve your software.</p></div><select aria-label="Sort applications" value={sort} onChange={e => setSort(e.target.value)}><option value="Recent">Most recent</option><option value="Name">Name A-Z</option></select></div><div className="toolbar"><div className="filter-tabs">{['All applications', 'Ready', 'Building', 'Draft'].map(f => <button className={filter === f ? 'selected' : ''} key={f} onClick={() => setFilter(f)}>{f}</button>)}</div><div className="toolbar-right"><label className="search-field"><Search size={15}/><input aria-label="Search applications" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search applications..."/></label><div className="view-toggle"><button aria-label="Grid view" aria-pressed={!list} className={!list ? 'selected' : ''} onClick={() => setList(false)}><LayoutGrid size={16}/></button><button aria-label="List view" aria-pressed={list} className={list ? 'selected' : ''} onClick={() => setList(true)}><List size={17}/></button></div></div></div><div className={`project-grid ${list ? 'list-view' : ''}`}>{visible.map(p => <ProjectCard key={p.id} project={p} onOpen={() => navigate(`/projects/${p.id}`)}/>)}{!query && filter === 'All applications' && <button className="new-project-card" onClick={openCreate}><span><Plus size={24}/></span><strong>Your next big idea</strong><p>Start with your vision.</p><small>Create an application<ArrowRight size={14}/></small></button>}</div>{visible.length === 0 && <div className="empty-state"><Search size={25}/><h3>No applications found</h3><p>Try a different name or filter.</p><button onClick={() => { setQuery(''); setFilter('All applications'); }}>Clear filters</button></div>}</section>
    <div className="workspace-footnote"><span>Prototype workspace. Examples illustrate the development lifecycle; AI generation is not connected.</span><Link to="/agents">Meet your AI team<ArrowRight size={13}/></Link></div><footer className="dashboard-footer"><span><Blocks size={14}/>CoMind. From imagination to application.</span><span>Your vision keeps evolving. So does your software.</span></footer>
  </main></div><dialog aria-labelledby="create-app-title" className="modal create-dialog" ref={dialog} onClick={e => { if (e.target === e.currentTarget)
        dialog.current?.close(); }}><button className="modal-close" aria-label="Close dialog" onClick={() => dialog.current?.close()}><X size={20}/></button><span className="modal-icon"><Sparkles size={25}/></span><h2 id="create-app-title">Start with your vision.</h2><form action={create}><p>Save your idea and open your application workspace.</p><label>Application name<input name="name" required maxLength={60} placeholder="e.g. My booking platform"/></label><label>What would you like to create?<textarea name="idea" value={idea} onChange={e => setIdea(e.target.value)} required maxLength={3000} placeholder="Describe your users, key features, and how your application should work."/></label><p className="creation-note">Creates a local project brief. Your AI team, live generation, and deployment will be available when services are connected.</p>{error && <p role="alert">{error}</p>}<button className="primary-button" type="submit">Create application<ArrowRight size={16}/></button></form></dialog></div>;
}
