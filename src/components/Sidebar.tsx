import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Sparkles, Menu, X, Bot, PanelsTopLeft, ArrowUpRight } from 'lucide-react';
export default function Sidebar() {
    const [open, setOpen] = useState(false);
    return <><button className="mobile-menu" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={20}/></button>{open && <button className="backdrop" aria-label="Close navigation" onClick={() => setOpen(false)}/>}
    <aside className={`sidebar ${open ? 'is-open' : ''}`} onKeyDown={e => { if (e.key === 'Escape')
        setOpen(false); }}>
      <Link className="brand" to="/dashboard"><img className="brand-logo" src={`${import.meta.env.BASE_URL}logo-removebg.png`} alt="CoMind" /><span>BETA</span></Link><button className="mobile-close" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={20}/></button>
      <div className="workspace-switch"><span className="workspace-avatar">D</span><div><strong>Dasun's workspace</strong><small>Your software studio</small></div></div>
      <p className="nav-label">BUILD YOUR VISION</p><nav>{[{ to: '/dashboard', name: 'Overview', icon: LayoutDashboard }, { to: '/agent-studio', name: 'Agent Studio', icon: Sparkles }, { to: '/projects', name: 'Applications', icon: FolderKanban }, { to: '/templates', name: 'Templates & Workflows', icon: PanelsTopLeft }, { to: '/agents', name: 'AI Team / Agents', icon: Bot }].map(item => <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}><item.icon size={18}/>{item.name}{item.to === '/agent-studio' && <span className="studio-new-badge">NEW</span>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="tip-card"><Sparkles size={21}/><h3>Your vision. Your software.</h3><p>Plan, design, develop, test, and deploy with an entire AI-powered team.</p><Link to="/welcome">Meet CoMind<ArrowUpRight size={14}/></Link></div><div className="profile"><span className="avatar">DT</span><div><strong>Dasun Thathsara</strong><small>Personal workspace</small></div></div></div>
    </aside></>;
}
