import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Activity, ArrowLeft, ArrowRight, Bot, Check, CheckCircle2, Code2, Download, ExternalLink, FileText, Globe, Layers, Monitor, Paintbrush, Rocket, Send, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { agents, getProjects } from './projectData';
type Brief = {
    requests: string[];
    headline: string;
    layout: 'cards' | 'list';
    accent: 'royal' | 'bright';
    checklist: boolean[];
    reviewApproved?: boolean;
};
function loadBrief(id: string, name: string): Brief {
    const fallback: Brief = { requests: [], headline: name, layout: 'cards', accent: 'royal', checklist: [false, false, false] };
    try {
        const saved = JSON.parse(localStorage.getItem(`comind-brief-${id}`) || 'null');
        if (saved && Array.isArray(saved.requests) && saved.requests.every((r: unknown) => typeof r === 'string'))
            return {
                requests: saved.requests,
                reviewApproved: saved.reviewApproved === true,
                headline: typeof saved.headline === 'string' ? saved.headline : name,
                layout: saved.layout === 'list' ? 'list' : 'cards',
                accent: saved.accent === 'bright' ? 'bright' : 'royal',
                checklist: [0, 1, 2].map(i => Array.isArray(saved.checklist) && saved.checklist[i] === true),
            };
    }
    catch { /* Use a new brief if the browser has no saved workspace. */ }
    return fallback;
}
export default function ProjectWorkspace() {
    const { id = '' } = useParams();
    const [searchParams] = useSearchParams();
    const project = getProjects().find(p => p.id === id);
    if (!project)
        return <div className="app-shell"><Sidebar /><div className="main-shell"><Navbar /><main className="main-content empty-state"><h1>Application not found</h1><p>This application is not saved in this browser.</p><Link className="primary-button" to="/projects">Back to applications</Link></main></div></div>;
    return <Workspace key={`${id}-${searchParams.get('tab') || ''}`} project={project}/>;
}
function Workspace({ project }: {
    project: ReturnType<typeof getProjects>[number];
}) {
    const [brief, setBrief] = useState(() => loadBrief(project.id, project.name));
    const [params] = useSearchParams();
    const requestedTab = params.get('tab') || 'Preview';
    const [tab, setTab] = useState(['Preview', 'Requirements', 'AI team', 'Tests', 'Deploy', 'Code', 'Activity'].includes(requestedTab) ? requestedTab : 'Preview');
    const [mobile, setMobile] = useState(false);
    const [screen, setScreen] = useState('Home');
    const [message, setMessage] = useState('');
    const [notice, setNotice] = useState('');
    function update(next: Brief) {
        try {
            localStorage.setItem(`comind-brief-${project.id}`, JSON.stringify(next));
            setBrief(next);
            setNotice('Saved to your local workspace.');
            return true;
        }
        catch {
            setNotice('Unable to save changes. Check your browser storage and try again.');
            return false;
        }
    }
    function exportBrief() {
        const url = URL.createObjectURL(new Blob([JSON.stringify({ application: project, requirements: brief.requests, design: { headline: brief.headline, layout: brief.layout, accent: brief.accent } }, null, 2)], { type: 'application/json' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'comind-application-brief.json';
        a.click();
        URL.revokeObjectURL(url);
        setNotice('Application brief exported. Generated source code is not available yet.');
    }
    const tabs = [{ name: 'Preview', icon: Monitor }, { name: 'Requirements', icon: FileText }, { name: 'AI team', icon: Bot }, { name: 'Tests', icon: ShieldCheck }, { name: 'Deploy', icon: Rocket }, { name: 'Code', icon: Code2 }, { name: 'Activity', icon: Activity }];
    return <div className="app-shell"><Sidebar /><div className="main-shell"><Navbar /><main className="main-content studio-content"><Link className="back-link" to="/projects"><ArrowLeft size={14}/>All applications</Link><div className="page-heading studio-heading"><div><span className="eyebrow">APPLICATION WORKSPACE</span><h1>{project.name}</h1><p>Shape your software, from the first idea to the next iteration.</p></div><button className="secondary-action" onClick={exportBrief}><Download size={15}/>Export brief</button></div><div className="prototype-notice"><Sparkles size={16}/><span>Concept workspace: changes save locally. AI agents, generated applications, tests, and deployment are not connected yet.</span></div>
  <div className="studio-grid"><section className="conversation-panel"><div className="panel-heading"><Sparkles size={17}/><h2>Build through conversation</h2><span className="quiet-badge">Brief mode</span></div><div className="conversation-messages"><div className="assistant-message"><span className="message-label">COMIND</span><p>This is your application brief. Describe the people it serves, the features it needs, and what you want to improve. Your requests stay with this project.</p></div><div className="user-message"><span className="message-label">YOUR VISION</span><p>{project.description}</p></div>{brief.requests.map((r, i) => <div className="user-message" key={i}><span className="message-label">CHANGE REQUEST {i + 1}</span><p>{r}</p><small><Check size={12}/>Saved to requirements</small></div>)}<div className="conversation-hint"><Bot size={18}/><p>Your AI team will plan and implement these requests once generation is connected.</p></div></div><form className="chat-composer" onSubmit={e => { e.preventDefault(); if (!message.trim())
        return; const next = { ...brief, requests: [...brief.requests, message.trim()] }; if (update(next))
        setMessage(''); }}><label className="sr-only" htmlFor="change-request">Add a requirement or change request</label><textarea id="change-request" value={message} onChange={e => setMessage(e.target.value)} maxLength={3000} required placeholder="Add a feature, describe a workflow, or request an improvement..."/><div><small>Save a request for your development team</small><button className="primary-button" type="submit" aria-label="Save change request"><Send size={15}/></button></div></form></section>
  <section className="workspace-panel"><div className="workspace-tabs" aria-label="Workspace sections">{tabs.map(t => <button key={t.name} className={tab === t.name ? 'selected' : ''} aria-pressed={tab === t.name} onClick={() => setTab(t.name)}><t.icon size={14}/>{t.name}</button>)}</div>
  {tab === 'Preview' && <><div className="preview-toolbar"><span><Globe size={13}/>Interactive concept preview</span><div><button aria-label="Desktop preview" aria-pressed={!mobile} onClick={() => setMobile(false)} className={!mobile ? 'selected' : ''}><Monitor size={15}/></button><button aria-label="Mobile preview" aria-pressed={mobile} onClick={() => setMobile(true)} className={mobile ? 'selected' : ''}><Smartphone size={15}/></button></div></div><div className="concept-canvas"><div className={`concept-app ${mobile ? 'mobile-preview' : ''} ${brief.accent === 'bright' ? 'bright-preview' : ''}`}><div className="concept-navigation"><strong>{project.name}</strong><div>{['Home', 'Features'].map(s => <button className={screen === s ? 'selected' : ''} onClick={() => setScreen(s)} key={s}>{s}</button>)}</div></div>{screen === 'Home' ? <div className="concept-home"><span className="eyebrow">YOUR APPLICATION STARTS HERE</span><h2>{brief.headline}</h2><p>{project.description}</p><button onClick={() => setScreen('Features')}>Explore features<ArrowRight size={14}/></button></div> : <div className="concept-home"><span className="eyebrow">PLANNED EXPERIENCE</span><h2>Built around your users.</h2><p>These concept sections illustrate a starting structure for your application.</p></div>}<div className={`concept-features ${brief.layout === 'list' ? 'feature-list' : ''}`}>{['Discover', 'Collaborate', 'Manage'].map((name, i) => <article key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{brief.requests[i] || ['A welcoming space to explore your product.', 'Connected workflows for the people you serve.', 'A clear view of the things that matter.'][i]}</p></article>)}</div><small className="concept-watermark">Concept wireframe / not a generated application</small></div></div><div className="design-controls"><div className="panel-heading"><Paintbrush size={16}/><h3>Visual customization</h3><span className="quiet-badge">Concept only</span></div><div className="design-fields"><label>Hero headline<input value={brief.headline} maxLength={80} onChange={e => update({ ...brief, headline: e.target.value })}/></label><label>Feature layout<select value={brief.layout} onChange={e => update({ ...brief, layout: e.target.value as Brief['layout'] })}><option value="cards">Cards</option><option value="list">List</option></select></label><label>Accent<select value={brief.accent} onChange={e => update({ ...brief, accent: e.target.value as Brief['accent'] })}><option value="royal">Royal Blue</option><option value="bright">Bright Royal Blue</option></select></label></div></div></>}
  {tab === 'Requirements' && <div className="workspace-tab-body"><span className="eyebrow">THE FOUNDATION</span><h2>Your product brief</h2>{project.status === 'Ready' && <div className="requirement-card"><h3>Application review</h3><p>Record your approval in this local workspace. This does not run release checks or deploy the application.</p><button className="primary-button" disabled={brief.reviewApproved} onClick={() => update({ ...brief, reviewApproved: true })}><Check size={14} />{brief.reviewApproved ? 'Review Approved' : 'Approve Review'}</button></div>}<p>Keep your vision and evolving requirements in one place.</p><article className="requirement-card"><h3>Initial idea</h3><p>{project.description}</p></article><h3>Requested improvements ({brief.requests.length})</h3>{brief.requests.length ? brief.requests.map((r, i) => <article className="requirement-card" key={i}><small>REQUEST {i + 1}</small><p>{r}</p></article>) : <p>Add your first requirement in the conversation panel.</p>}</div>}
  {tab === 'AI team' && <div className="workspace-tab-body"><span className="eyebrow">COLLABORATIVE INTELLIGENCE</span><h2>Your development team</h2><p>Seven specialist roles working toward one shared vision. Agents are awaiting a service connection.</p><div className="agent-roster">{agents.map(a => <article key={a.name}><span className="stat-icon accent"><Bot size={18}/></span><div><h3>{a.name}</h3><p>{a.role}</p></div><span className="quiet-badge">Not connected</span></article>)}</div></div>}
  {tab === 'Tests' && <div className="workspace-tab-body"><ShieldCheck className="tab-hero-icon" size={35}/><h2>Confidence at every step.</h2><p>Quality checks will appear here when a generated application and test runner are connected.</p><div className="test-summary"><span><strong>0</strong>Tests run</span><span><strong>0</strong>Passed</span><span><strong>0</strong>Failed</span></div><div className="requirement-card"><h3>Planned quality coverage</h3><ul><li>Core user journeys and business rules</li><li>Frontend and backend integration</li><li>Authentication and access control</li><li>Regression checks after feature changes</li></ul></div><span className="quiet-badge">No test results yet</span></div>}
  {tab === 'Deploy' && <div className="workspace-tab-body"><Rocket className="tab-hero-icon" size={35}/><h2>From workspace to the world.</h2><p>Prepare for a release while your deployment provider is being connected.</p><h3>Release preparation</h3><p>Track your own review. This checklist does not run tests or deploy your application.</p>{['Product requirements reviewed', 'Design reviewed with stakeholders', 'Deployment requirements documented'].map((label, i) => <label className="release-check" key={label}><input type="checkbox" checked={!!brief.checklist[i]} onChange={e => update({ ...brief, checklist: brief.checklist.map((v, j) => j === i ? e.target.checked : v) })}/><span>{label}</span></label>)}<div className="deployment-status"><Globe size={18}/><div><h3>No deployment connected</h3><p>No live URL or hosting provider is configured.</p></div></div><button className="primary-button" disabled><ExternalLink size={15}/>Deployment unavailable</button></div>}
  {tab === 'Activity' && <div className="workspace-tab-body"><Activity className="tab-hero-icon" size={35} /><h2>Application activity</h2><p>Execution and deployment logs will appear when runtime services are connected. Example metrics on application cards do not represent live execution.</p><div className="requirement-card"><h3>Workspace created</h3><p>{project.description}</p></div>{brief.requests.map((request, i) => <div className="requirement-card" key={i}><small>LOCAL CHANGE REQUEST {i + 1}</small><p>{request}</p></div>)}</div>}
        {tab === 'Code' && <div className="workspace-tab-body"><Code2 className="tab-hero-icon" size={35}/><h2>Your software. Your source.</h2>{project.repositoryUrl && <div className="requirement-card"><h3>Linked repository</h3><p>{project.repositoryUrl}</p><p>Source import awaits a connected Git provider. No repository code has been downloaded.</p></div>}<p>CoMind is designed to give you ownership of the frontend, backend, and supporting application code.</p><div className="source-layers">{['Frontend interface', 'Backend services', 'Database models', 'Tests and deployment configuration'].map(label => <div key={label}><Layers size={17}/><span>{label}</span><small>Not generated</small></div>)}</div><p>No source code has been generated yet. You can export your application brief to keep a copy of your requirements.</p><button className="secondary-action" onClick={exportBrief}><Download size={15}/>Export application brief</button></div>}
  </section></div><p className="save-notice" role="status">{notice || <><CheckCircle2 size={13}/>Your ideas stay in this browser. Export your brief to keep a copy.</>}</p></main></div></div>;
}
