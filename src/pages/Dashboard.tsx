import Dropdown from '../components/Dropdown'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Plus, Rocket, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { ActiveProjectsCard, AICreditsCard, DeployedProjectsCard, TotalProjectsCard } from '../components/DashboardStats'
import DashboardActivity from '../components/DashboardActivity'
import { ProjectStatusChart } from '../components/DashboardCharts'
import { getProjects, sampleProjects } from './projectData'
import { projectGrowth } from './dashboardData'
export default function Dashboard() {
  const [days, setDays] = useState(30)
  const deploymentDialog = useRef<HTMLDialogElement>(null)
  const projects = getProjects()
  const isExample = projects === sampleProjects
  const dated = projects.filter(p => p.createdAt && !Number.isNaN(Date.parse(p.createdAt)))
  const statuses = [
    { label: 'In development', value: projects.filter(p => p.status === 'Building').length, color: 'var(--color-info)' },
    { label: 'Ready for review', value: projects.filter(p => p.status === 'Ready').length, color: 'var(--color-success)' },
    { label: 'Deployed', value: projects.filter(p => p.status === 'Deployed').length, color: 'var(--color-primary)' },
    { label: 'Draft', value: projects.filter(p => p.status === 'Draft').length, color: 'var(--color-warning)' },
  ]
  return <div className="app-shell reference-dashboard"><Sidebar /><div className="main-shell"><Navbar /><main className="main-content analytics-dashboard">
    <div className="reference-dashboard-header"><div><div className="reference-title"><h1>Workspace statistics</h1><span className="quiet-badge">{isExample ? 'Example project data' : 'Saved project data'}</span><span className="quiet-badge blue-badge">Multi-Agent System</span></div><p>Multi-agent system development, testing, and deployment overview</p></div><div className="dashboard-actions"><label className="analytics-period"><CalendarDays size={15} /><span className="sr-only">Chart date range</span><Dropdown value={days} onChange={e => setDays(Number(e.target.value))}><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option></Dropdown></label><Link className="primary-button" to="/projects"><Plus size={15} />New Agent System</Link><button className="secondary-action" onClick={() => deploymentDialog.current?.showModal()}><Rocket size={15} />Deploy App</button></div></div>
    <section className="stats-grid" aria-label="Project and AI credit statistics"><TotalProjectsCard value={projects.length} note={isExample ? 'Example project portfolio' : 'Your application portfolio'} /><ActiveProjectsCard totalProjects={projects.length} value={statuses[0].value} note="Projects in development" /><DeployedProjectsCard onConnect={() => deploymentDialog.current?.showModal()} value={null} note="Awaiting production connection" /><AICreditsCard value={null} note="Connect billing to view your balance" /></section>
    <div className="analytics-grid"><DashboardActivity data={projectGrowth(projects, days)} datedCount={dated.length} undatedCount={projects.length - dated.length} /><ProjectStatusChart statuses={statuses} /></div>
  </main></div><dialog className="modal create-dialog" ref={deploymentDialog} aria-labelledby="deployment-title"><button className="modal-close" aria-label="Close deployment selector" onClick={() => deploymentDialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Rocket size={25} /></span><h2 id="deployment-title">Choose an application</h2><p>Open a project to review deployment preparation. A hosting provider is not connected yet.</p><div className="deployment-project-list">{projects.map(p => <Link key={p.id} to={`/projects/${encodeURIComponent(p.id)}/deploy`}><span>{p.name}</span><Rocket size={15} /></Link>)}{!projects.length && <Link to="/projects">Create your first application</Link>}</div></dialog></div>
}
