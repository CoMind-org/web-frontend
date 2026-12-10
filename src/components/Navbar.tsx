import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Bell, Blocks, ChevronRight, Globe, Search } from 'lucide-react'
export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [notifications, setNotifications] = useState(false)
  const inStudio = pathname === '/agent-studio'
  const inTeam = pathname === '/agents'
  const title = inStudio ? 'Agent Studio' : pathname.startsWith('/projects/') ? 'Application workspace' : pathname === '/templates' ? 'Templates' : pathname === '/agents' ? 'AI Team / Agents' : pathname === '/projects' ? 'Applications' : 'Overview'
  return <header className="topbar"><div className="breadcrumbs"><Blocks size={17} />Workspace<ChevronRight size={13} /><span>{title}</span><span className="workspace-active"><i />Local</span></div><form className="global-search" onSubmit={e => { e.preventDefault(); navigate(`${inStudio ? '/agent-studio' : inTeam ? '/agents' : '/projects'}?search=${encodeURIComponent(query.trim())}`) }}><Search size={15} /><input aria-label={inStudio || inTeam ? "Search agents" : "Search applications"} placeholder={inTeam ? "Search agents, roles, capabilities..." : inStudio ? "Search agents, prompts, tools, workflows..." : "Search projects and applications..."} value={query} onChange={e => setQuery(e.target.value)} /><kbd>Enter</kbd></form><div className="topbar-right"><span className="local-workspace"><Globe size={13} />Local workspace</span><Link to="/welcome" className="product-link">About CoMind</Link><div className="notification-control"><button aria-label="Notifications" aria-expanded={notifications} className="topbar-icon" onClick={() => setNotifications(!notifications)}><Bell size={18} /></button>{notifications && <div className="notification-popover"><strong>You're all caught up</strong><p>No new workspace notifications.</p></div>}</div><div className="topbar-profile"><span className="avatar">DT</span><div><strong>Dasun Thathsara</strong><small>Personal workspace</small></div></div></div></header>
}
