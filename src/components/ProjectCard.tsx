import { Activity, Check, CheckCheck, CircleCheck, Clock3, Code2, Eye, ExternalLink, GitBranch, Link2, Star, Users } from 'lucide-react'
export type ApplicationView = 'Plan' | 'Preview' | 'Requirements' | 'AI team' | 'Tests' | 'Deploy' | 'Code' | 'Activity' | 'Studio'
export type Project = {
  id: string; apiStatus?: number; planIds?: string[]; createdAt?: string; updatedAt?: string; name: string; description: string; lastActive: string;
  status: 'Ready' | 'Building' | 'Draft' | 'Deployed'; stack: string; color: string;
  example?: boolean; technologies?: string[]; assignedAgents?: { name: string; role: string }[];
  tests?: { passed: number; total: number }; uptime?: string; reviewScore?: number; activity?: string;
  repositoryUrl?: string; deploymentLabel?: string;
}
export default function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: (tab?: ApplicationView) => void }) {
  const deployed = p.status === 'Deployed', ready = p.status === 'Ready'
  const StatusIcon = deployed ? CircleCheck : ready ? Eye : p.status === 'Building' ? Code2 : GitBranch
  const agents = p.assignedAgents || []
  const stack = p.technologies?.length ? p.technologies : [p.stack]
  return <article className="application-card"><header><h2>{p.name}</h2><span className={`application-status ${p.status.toLowerCase()}`}><StatusIcon size={12} />{deployed ? 'Deployed' : ready ? 'Ready for Review' : p.status === 'Building' ? 'In Development' : 'Draft'}</span></header>
    {deployed && <button className="application-live-link" onClick={() => onOpen('Deploy')}><Link2 size={13} /><span>{p.deploymentLabel || 'Deployment details'}</span><ExternalLink size={12} /></button>}
    <div className="application-team"><div className="agent-avatar-stack" aria-label={agents.length ? agents.map(a => a.name).join(', ') : 'No agents assigned'}>{agents.length ? agents.slice(0, 5).map((a, i) => <span key={`${a.name}-${i}`} className={`agent-avatar avatar-tone-${i}`} title={`${a.name}: ${a.role}`}>{a.name.split(' ').map(s => s[0]).slice(0, 2).join('')}</span>) : <span className="unassigned-avatar"><Users size={19} /></span>}</div><div><strong>{agents.length ? `${agents.length} Agents ${ready ? 'completed' : deployed ? 'active' : 'assigned'}` : 'No agents assigned'}</strong><small>{agents.length ? agents.map(a => a.role).join(', ') : 'Set up your collaborative AI team'}</small></div></div>
    <div className="application-stack">{stack.map(t => <span key={t}>{t}</span>)}</div>
    <div className="application-metrics">{deployed ? <><div><span><Clock3 size={13} />Uptime</span><strong>{p.uptime || 'Not connected'}</strong></div><div><span><Activity size={13} />API Health</span><strong>{p.example ? 'Healthy (example)' : 'Not connected'}</strong></div></> : ready ? <><div><span><Star size={13} />Review score</span><strong>{p.reviewScore !== undefined ? `${p.reviewScore}% Ready` : 'Not evaluated'}</strong></div><div className="application-checks"><Check size={14} /><span>{p.tests ? p.tests.passed === p.tests.total ? `All ${p.tests.total} automated checks passed` : `${p.tests.passed}/${p.tests.total} automated checks passed` : 'Automated checks not connected'}</span></div></> : <><div><span><CheckCheck size={13} />Tests</span><strong>{p.tests ? `${p.tests.passed}/${p.tests.total} passed (${p.tests.total ? Math.round(p.tests.passed / p.tests.total * 100) : 0}%)` : 'Not run yet'}</strong></div><div><span><Activity size={13} />Agent activity</span><strong>{p.activity || 'Awaiting connection'}</strong></div></>}
    <div><span><Clock3 size={13} />Last updated</span><strong>{p.lastActive}</strong></div></div>
    {p.example && <small className="application-example-label">Example application &middot; Illustrative metrics</small>}
    <div className="application-card-actions"><button className={deployed || ready ? 'primary-button' : 'secondary-action'} onClick={() => onOpen(deployed ? 'Deploy' : ready ? 'Requirements' : p.status === 'Draft' ? 'Plan' : 'Studio')}>{deployed ? 'View Deployment' : ready ? 'Review & Approve' : p.status === 'Draft' ? 'Open Workspace' : 'Open in Studio'}</button><button className="secondary-action" onClick={() => onOpen(deployed ? 'Activity' : ready ? 'Tests' : 'Preview')}>{deployed ? 'View Logs' : ready ? 'Test Bench' : 'Preview'}</button></div>
  </article>
}
