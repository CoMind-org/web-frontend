import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Blocks, LayoutDashboard, FolderKanban, Sparkles, Menu, X, Bot, PanelsTopLeft, ArrowUpRight } from 'lucide-react';
export default function Sidebar() {
    const [open, setOpen] = useState(false);
    return <><button className="mobile-menu" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={20}/></button>{open && <button className="backdrop" aria-label="Close navigation" onClick={() => setOpen(false)}/>}
    <aside className={`sidebar ${open ? 'is-open' : ''}`} onKeyDown={e => { if (e.key === 'Escape')
        setOpen(false); }}>
      <Link className="brand" to="/dashboard"><Blocks size={30}/>CoMind<span>BETA</span></Link><button className="mobile-close" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={20}/></button>
      <div className="workspace-switch"><span className="workspace-avatar">D</span><div><strong>Dasun's workspace</strong><small>Your software studio</small></div></div>
      <p className="nav-label">BUILD YOUR VISION</p><nav>{[{ to: '/dashboard', name: 'Overview', icon: LayoutDashboard }, { to: '/projects', name: 'Applications', icon: FolderKanban }, { to: '/templates', name: 'Templates & Workflows', icon: PanelsTopLeft }, { to: '/agents', name: 'AI Team / Agents', icon: Bot }].map(item => <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}><item.icon size={18}/>{item.name}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="tip-card"><Sparkles size={21}/><h3>Your vision. Your software.</h3><p>Plan, design, develop, test, and deploy with an entire AI-powered team.</p><Link to="/welcome">Meet CoMind<ArrowUpRight size={14}/></Link></div><div className="profile"><span className="avatar">DT</span><div><strong>Dasun Thathsara</strong><small>Personal workspace</small></div></div></div>
    </aside></>;
}
