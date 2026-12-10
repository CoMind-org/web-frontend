import { Activity, Bot, Code2, Network, Palette, Rocket, Server, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import type { TeamAgent, TeamRole } from '../pages/agentTeamData'
export function TeamRoleIcon({ role, size = 22 }: { role: TeamRole; size?: number }) {
  const Icon = role === 'plan' ? Bot : role === 'architect' ? Network : role === 'design' ? Palette : role === 'frontend' ? Code2 : role === 'backend' ? Server : role === 'test' ? ShieldCheck : role === 'deploy' ? Rocket : SlidersHorizontal
  return <Icon size={size} strokeWidth={1.6} />
}
export function AgentTeamCard({ agent, onConfigure, onCanvas }: { agent: TeamAgent; onConfigure: () => void; onCanvas: () => void }) {
  const stage = agent.role === 'plan' ? 'Plan' : agent.role === 'architect' ? 'Architect' : agent.role === 'design' ? 'Design' : agent.role === 'frontend' || agent.role === 'backend' ? 'Develop' : agent.role === 'test' ? 'Test' : agent.role === 'deploy' ? 'Deploy' : 'Custom'
  return <article className={`team-agent-card team-role-${agent.role}`}><div className="team-agent-card-body"><header><span className="team-role-icon"><TeamRoleIcon role={agent.role} /></span><div><h2>{agent.name}</h2><span className={`team-agent-state ${agent.enabled ? 'enabled' : ''}`}><i />{agent.enabled ? 'Active' : 'Idle'} &middot; {agent.enabled ? 'Awaiting runtime' : 'Not enabled'}</span></div><span className="team-stage-badge">{stage}</span></header><p>{agent.description}</p><dl><div><dt>Capabilities</dt><dd>{agent.capabilities || 'Not configured'}</dd></div><div><dt>Model</dt><dd>{agent.model || 'Not configured'}</dd></div></dl></div><footer><span><Activity size={12} />{agent.enabled ? 'Ready for configuration' : 'Awaiting next assignment'}</span><button onClick={agent.role === 'architect' ? onCanvas : onConfigure}>{agent.role === 'architect' ? 'View Canvas' : agent.role === 'frontend' || agent.role === 'backend' ? 'Inspect' : 'Configure'}</button></footer></article>
}
