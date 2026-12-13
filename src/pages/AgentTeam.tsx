import Dropdown from '../components/Dropdown'
import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Download, Info, Network, Plus, Search, Settings, Trash2, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { AgentTeamCard, TeamRoleIcon } from '../components/AgentTeamCard'
import { loadTeam, loadTeamSettings } from './agentTeamData'
import type { TeamAgent, TeamRole } from './agentTeamData'
import { loadWorkflow } from './agentStudioData'
import type { StudioAgent } from './agentStudioData'

export default function AgentTeam() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [team, setTeam] = useState(loadTeam)
  const [settings, setSettings] = useState(loadTeamSettings)
  const [query, setQuery] = useState(params.get('search') || '')
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState<TeamAgent | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const editor = useRef<HTMLDialogElement>(null)
  const settingsDialog = useRef<HTMLDialogElement>(null)
  const active = team.filter(a => a.enabled).length
  const visible = team.filter(a => `${a.name} ${a.description} ${a.capabilities} ${a.model}`.toLowerCase().includes(query.trim().toLowerCase()) && (filter === 'all' || filter === 'active' && a.enabled || filter === 'idle' && !a.enabled || filter === 'custom' && a.custom))
  function openAgent(agent: TeamAgent) { setEditing({ ...agent }); setIsNew(false); setError(''); editor.current?.showModal() }
  function provision() { const id = `custom-${crypto.randomUUID()}`; setEditing({ id, name:'', role:'custom', description:'', capabilities:'', model:settings.defaultModel, systemPrompt:'', enabled:false, custom:true, canvasId:id }); setIsNew(true); setError(''); editor.current?.showModal() }
  function closeEditor() { editor.current?.close(); setEditing(null) }
  function sendToCanvas(agent: TeamAgent) {
    const workflow = loadWorkflow()
    const existing = workflow.agents.find(a => a.id === agent.canvasId)
    const kind: StudioAgent['kind'] = agent.role === 'architect' ? 'architect' : agent.role === 'frontend' || agent.role === 'backend' ? 'developer' : agent.role === 'test' ? 'tester' : agent.role === 'deploy' ? 'deployer' : 'specialist'
    const nextAgent: StudioAgent = { id:agent.canvasId, name:agent.name, description:agent.description, model:agent.model || 'Not configured', role:agent.systemPrompt, kind, tools:existing?.tools || [], x:existing?.x ?? 220, y:existing?.y ?? Math.min(1050, Math.max(555, ...workflow.agents.map(a => a.y)) + 130) }
    const next = { ...workflow, agents:existing ? workflow.agents.map(a => a.id === nextAgent.id ? nextAgent : a) : [...workflow.agents,nextAgent], connections:existing ? workflow.connections : [...workflow.connections,{from:workflow.agents.some(a => a.id === 'architect') ? 'architect' : 'prompt',to:nextAgent.id}] }
    try { localStorage.setItem('comind-agent-workflow',JSON.stringify(next)) }
    catch { setError('Agent configuration saved, but the workflow could not be saved. Check browser storage.'); return false }
    editor.current?.close(); navigate(`/agent-studio?agent=${encodeURIComponent(agent.canvasId)}`); return true
  }
  function saveAgent(data: FormData) {
    if (!editing) return
    const agent = { ...editing, name:editing.name.trim(),description:editing.description.trim(),capabilities:editing.capabilities.trim(),model:editing.model.trim(),systemPrompt:editing.systemPrompt.trim() }
    if (!agent.name || !agent.description || !agent.systemPrompt) { setError('Enter a name, description, and system instructions.'); return }
    const next = isNew ? [...team,agent] : team.map(a => a.id === agent.id ? agent : a)
    try { localStorage.setItem('comind-ai-team',JSON.stringify(next)) }
    catch { setError('Unable to save this agent. Check browser storage and try again.'); return }
    setTeam(next); setNotice(`${agent.name} configuration saved locally.`)
    if (data.get('action') === 'canvas') { sendToCanvas(agent); return }
    closeEditor()
  }
  function removeCustom() {
    if (!editing?.custom) return
    const next = team.filter(a => a.id !== editing.id)
    try { localStorage.setItem('comind-ai-team',JSON.stringify(next)) }
    catch { setError('Unable to remove this agent. Check browser storage.'); return }
    setTeam(next); setNotice('Custom role removed from the team directory. Existing canvas copies are retained.'); closeEditor()
  }
  function saveSettings(data: FormData) {
    const coordination = String(data.get('coordination'))
    const next = { defaultModel:String(data.get('defaultModel')).trim(),coordination:coordination === 'parallel' ? 'parallel' as const : coordination === 'sequential' ? 'sequential' as const : 'hybrid' as const,requireApproval:data.get('requireApproval') === 'on' }
    try { localStorage.setItem('comind-team-settings',JSON.stringify(next)) }
    catch { setNotice('Unable to save team settings. Check browser storage.'); return }
    setSettings(next); setNotice('Team preferences saved locally. Runtime enforcement requires connected services.'); settingsDialog.current?.close()
  }
  function exportTeam() { const url = URL.createObjectURL(new Blob([JSON.stringify({ agents:team,settings },null,2)],{type:'application/json'})); const a=document.createElement('a');a.href=url;a.download='comind-ai-team.json';a.click();URL.revokeObjectURL(url);setNotice('Team configuration exported.') }
  const filters = [{value:'all',name:'All Agents',count:team.length},{value:'active',name:'Active',count:active},{value:'idle',name:'Idle',count:team.length-active},{value:'custom',name:'Custom Agents',count:team.filter(a=>a.custom).length}]
  return <div className="app-shell ai-team-shell"><Sidebar /><div className="main-shell"><Navbar /><main className="ai-team-page"><header className="ai-team-heading"><div><span className="eyebrow">COLLABORATIVE INTELLIGENCE &middot; MULTI-AGENT SWARM</span><h1>Meet your AI team</h1></div><div className="ai-team-controls"><div className="team-status-filters" aria-label="Filter AI agents">{filters.map(f=><button key={f.value} className={filter===f.value?'selected':''} aria-pressed={filter===f.value} onClick={()=>setFilter(f.value)}>{f.name}{f.value!=='custom'&&` (${f.count})`}</button>)}</div><label className="team-agent-search"><Search size={14} /><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search agents..." aria-label="Search agents by name, role, or capability" /></label><button className="primary-button" onClick={provision}><Plus size={14} />Provision Agent</button><button className="secondary-action" onClick={()=>settingsDialog.current?.showModal()}><Settings size={14} />Team Settings</button></div><p>{team.filter(a=>!a.custom).length} specialist roles across the complete software development lifecycle, orchestrating collaboratively.</p></header>
  <div className="orchestration-hub"><Info size={16} /><p><strong>Orchestration Hub:</strong> {team.length} agent roles configured. {active} enabled in this workspace. AI execution is not connected; Active means enabled in your local configuration.</p></div>
  <section className="ai-team-grid" aria-label="AI team directory">{visible.map(a=><AgentTeamCard key={a.id} agent={a} onConfigure={()=>openAgent(a)} onCanvas={()=>{if(loadWorkflow().agents.some(node=>node.id===a.canvasId)) navigate(`/agent-studio?agent=${encodeURIComponent(a.canvasId)}`); else openAgent(a)}} />)}</section>{!visible.length&&<div className="team-directory-empty"><Search size={28} /><h2>No agents found</h2><p>Try another role or capability, or provision a custom specialist.</p><div><button className="secondary-action" onClick={()=>{setFilter('all');setQuery('')}}>Clear filters</button><button className="primary-button" onClick={provision}><Plus size={14} />Provision Agent</button></div></div>}
  {notice&&<p className="team-save-notice" role="status"><Check size={13} />{notice}</p>}
  </main></div>
  <dialog className="modal create-dialog team-agent-dialog" ref={editor} aria-labelledby="team-agent-dialog-title"><button className="modal-close" aria-label="Close agent configuration" onClick={closeEditor}><X size={20} /></button>{editing&&<><span className={`modal-icon team-role-${editing.role}`}><TeamRoleIcon role={editing.role} size={25} /></span><h2 id="team-agent-dialog-title">{isNew?'Provision an agent':editing.name}</h2><form action={saveAgent}><p>Configure this role locally. Credentials and AI execution are not connected.</p><div className="team-form-row"><label>Agent name<input required maxLength={70} value={editing.name} onChange={e=>setEditing({...editing,name:e.target.value})} /></label><label>Specialty<Dropdown value={editing.role} onChange={e=>setEditing({...editing,role:e.target.value as TeamRole})}><option value="plan">Product Strategy</option><option value="architect">Architecture</option><option value="design">UI/UX Design</option><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="test">Quality Assurance</option><option value="deploy">DevOps</option><option value="custom">Custom Specialist</option></Dropdown></label></div><label>Description<textarea required maxLength={300} value={editing.description} onChange={e=>setEditing({...editing,description:e.target.value})} /></label><label>Capabilities<input maxLength={300} value={editing.capabilities} placeholder="e.g. React, Accessibility, TypeScript" onChange={e=>setEditing({...editing,capabilities:e.target.value})} /></label><label>Model identifier<input maxLength={100} value={editing.model} placeholder="Provider / model ID (optional)" onChange={e=>setEditing({...editing,model:e.target.value})} /></label><label>System instructions<textarea required maxLength={4000} rows={4} value={editing.systemPrompt} onChange={e=>setEditing({...editing,systemPrompt:e.target.value})} /></label><label className="team-enable-toggle"><input type="checkbox" checked={editing.enabled} onChange={e=>setEditing({...editing,enabled:e.target.checked})} /><span>Enable this role in the team directory<small>This changes local availability; it does not start AI execution.</small></span></label>{error&&<p role="alert">{error}</p>}<div className="team-dialog-actions"><button className="secondary-action" type="submit" name="action" value="save"><Check size={14} />Save Configuration</button><button className="primary-button" type="submit" name="action" value="canvas"><Network size={14} />Use in Canvas<ArrowRight size={13} /></button></div>{editing.custom&&!isNew&&<button type="button" className="team-remove-agent" onClick={removeCustom}><Trash2 size={13} />Remove custom role</button>}</form></>}</dialog>
  <dialog className="modal create-dialog" ref={settingsDialog} aria-labelledby="team-settings-title"><button className="modal-close" aria-label="Close team settings" onClick={()=>settingsDialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Settings size={25} /></span><h2 id="team-settings-title">Team settings</h2><form action={saveSettings}><p>Set defaults for new agents and save your orchestration preferences.</p><label>Default model for new agents<input name="defaultModel" maxLength={100} defaultValue={settings.defaultModel} placeholder="Provider / model ID" /></label><label>Preferred coordination<Dropdown name="coordination" defaultValue={settings.coordination}><option value="hybrid">Hybrid workflow</option><option value="sequential">Sequential handoffs</option><option value="parallel">Parallel collaboration</option></Dropdown></label><label className="team-enable-toggle"><input type="checkbox" name="requireApproval" defaultChecked={settings.requireApproval} /><span>Require human approval before production deployment</span></label><p className="creation-note">Preferences save locally. Coordination and approval enforcement require a connected runtime.</p><button className="primary-button" type="submit"><Check size={14} />Save Team Settings</button><button className="secondary-action team-export-button" type="button" onClick={exportTeam}><Download size={14} />Export Team Configuration</button></form></dialog></div>
}
