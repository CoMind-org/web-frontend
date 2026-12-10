import { useId, useRef } from 'react'
import { ArrowUpRight, Cpu, Hammer, Network, Rocket, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type StatProps = { value: number | null; note?: string }
function StatisticCard({ title, value, icon: Icon, tone, badge, children, suffix }: StatProps & { title: string; icon: LucideIcon; tone: string; badge?: ReactNode; suffix?: ReactNode; children: ReactNode }) {
  return <article className={`stat-card dashboard-stat reference-stat ${tone}`}><div className="reference-stat-heading"><h2>{title}</h2><span className="stat-icon"><Icon size={25} strokeWidth={1.6} aria-hidden="true" /></span></div><div className="reference-stat-value"><strong>{value === null ? <span aria-label="Not available">&mdash;</span> : value.toLocaleString()}</strong>{suffix}{badge}</div>{children}</article>
}
function ProjectSparkline() {
  const id = useId()
  return <svg className="project-sparkline" viewBox="0 0 320 55" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--color-info)" stopOpacity=".3" /><stop offset="1" stopColor="var(--color-info)" stopOpacity="0" /></linearGradient></defs><path d="M1 46 C25 39 46 28 65 32 S101 47 124 32 S155 10 179 18 S215 34 241 27 S283 16 319 6 L319 55 L1 55 Z" fill={`url(#${id})`} /><path d="M1 46 C25 39 46 28 65 32 S101 47 124 32 S155 10 179 18 S215 34 241 27 S283 16 319 6" fill="none" stroke="var(--color-hover)" strokeWidth="2" /></svg>
}
export function TotalProjectsCard(props: StatProps) {
  return <StatisticCard {...props} title="Total Projects / Systems" icon={Network} tone="accent" badge={<span className="metric-pill project-count-pill">Your portfolio</span>}><ProjectSparkline /><small className="reference-stat-note">{props.note}</small></StatisticCard>
}
export function ActiveProjectsCard(props: StatProps & { totalProjects?: number }) {
  return <StatisticCard {...props} title="Active Projects" icon={Hammer} tone="blue" badge={<span className="metric-pill"><i />{props.value ? 'In Development' : 'No active projects'}</span>}><div className="card-lower-content"><div className="metric-detail">Active share of portfolio: {props.totalProjects ? Math.round((props.value || 0) / props.totalProjects * 100) : 0}%</div><div className="metric-rule active-share-track" role="progressbar" aria-label="Active share of project portfolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={props.totalProjects ? Math.round((props.value || 0) / props.totalProjects * 100) : 0}><span style={{ width: `${props.totalProjects ? (props.value || 0) / props.totalProjects * 100 : 0}%` }} /></div><small className="reference-stat-note">{props.note} &middot; Agents not connected</small></div></StatisticCard>
}
export function DeployedProjectsCard(props: StatProps & { onConnect?: () => void }) {
  return <StatisticCard {...props} title="Deployed Systems" icon={Rocket} tone="green" badge={<span className="metric-pill neutral">Pending connection</span>}><div className="card-lower-content"><div className="metric-detail">Deployment service not connected</div><button className="metric-service" onClick={props.onConnect}>Connect Production Environment</button></div></StatisticCard>
}
export function AICreditsCard(props: StatProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <><StatisticCard {...props} title="Available AI Credits" icon={Cpu} tone="credit" suffix={<span className="credit-limit">/ &mdash;</span>}><div className="card-lower-content"><div className="metric-rule credit-track" aria-label="Credit balance not available" /><div className="metric-detail">AI billing not connected &middot; Balance unavailable</div><button className="connect-billing" onClick={() => dialog.current?.showModal()}>Connect Billing<ArrowUpRight size={13} /></button></div></StatisticCard><dialog className="modal create-dialog" ref={dialog} aria-labelledby="billing-dialog-title"><button className="modal-close" aria-label="Close billing information" onClick={() => dialog.current?.close()}><X size={20} /></button><span className="modal-icon"><Cpu size={25} /></span><h2 id="billing-dialog-title">AI billing</h2><p>A billing provider has not been integrated yet. Your credit balance and usage will appear here when billing is connected.</p><button className="primary-button" onClick={() => dialog.current?.close()}>Got it</button></dialog></>
}
