import NetworkEmpty from './NetworkEmpty'
import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { BarChart3, ChartNoAxesCombined, Coins, Donut, Sparkles, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TrendPoint } from '../pages/dashboardData'

type ChartFrameProps = { title: string; subtitle: string; icon: LucideIcon; children: ReactNode; footer: ReactNode }
function ChartFrame({ title, subtitle, icon: Icon, children, footer }: ChartFrameProps) {
  const id = useId()
  return <section className="analytics-card" aria-labelledby={id}><div className="analytics-heading"><span className="analytics-icon"><Icon size={18} aria-hidden="true" /></span><div><h2 id={id}>{title}</h2><p>{subtitle}</p></div></div>{children}<div className="analytics-footer">{footer}</div></section>
}
function EmptyPlot({ type, message, description }: { type: 'area' | 'bar'; message: string; description: string }) {
  return <div className="analytics-empty-plot"><svg viewBox="0 0 520 195" aria-hidden="true" preserveAspectRatio="none">{[20, 65, 110, 155].map(y => <line key={y} x1="32" x2="505" y1={y} y2={y} className="chart-gridline" />)}<line x1="32" x2="505" y1="180" y2="180" className="chart-gridline" /></svg><div className="analytics-empty-copy"><span>{type === 'bar' ? <BarChart3 size={24} /> : <ChartNoAxesCombined size={24} />}</span><strong>{message}</strong><p>{description}</p></div></div>
}
function AreaPlot({ data, label }: { data: TrendPoint[]; label: string }) {
  const id = useId().replace(/:/g, '')
  const [active, setActive] = useState<number | null>(null)
  const max = Math.max(1, ...data.map(p => p.value))
  const upper = max <= 4 ? 4 : Math.ceil(max / 4) * 4
  const points = data.map((point, i) => ({ ...point, x: 38 + i / Math.max(1, data.length - 1) * 465, y: 168 - point.value / upper * 144 }))
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const ticks = [...new Set([0, Math.floor((data.length - 1) / 3), Math.floor((data.length - 1) * 2 / 3), data.length - 1])]
  return <div className="area-plot"><svg viewBox="0 0 520 205" role="img" aria-label={label}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity=".32" /><stop offset="100%" stopColor="var(--color-primary)" stopOpacity=".02" /></linearGradient></defs>{[0, 1, 2, 3, 4].map(i => <g key={i}><line x1="38" x2="503" y1={168 - i * 36} y2={168 - i * 36} className="chart-gridline" /><text x="25" y={172 - i * 36} textAnchor="end" className="chart-axis-text">{upper / 4 * i}</text></g>)}<path d={`${line} L503,168 L38,168 Z`} fill={`url(#${id})`} /><path d={line} fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinejoin="round" />{ticks.map(i => <text key={i} x={points[i].x} y="193" textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'} className="chart-axis-text">{data[i].label}</text>)}{points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={active === i ? 5 : 3} fill={active === i ? 'var(--color-text)' : 'var(--color-primary)'} tabIndex={0} role="img" aria-label={`${p.label}: ${p.value} projects`} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}><title>{`${p.label}: ${p.value} projects`}</title></circle>)}</svg><div className="chart-readout" aria-live="polite">{active === null ? 'Hover or focus a point to inspect project totals' : `${data[active].label}: ${data[active].value.toLocaleString()} projects`}</div></div>
}
export function ProjectGrowthChart({ data, undatedCount, datedCount }: { data: TrendPoint[]; undatedCount: number; datedCount: number }) {
  return <ChartFrame title="Multi-Agent System Growth & Activity" subtitle="Cumulative projects and agent interactions over time" icon={TrendingUp} footer={<><span className="chart-key"><i className="series-primary" />Created projects</span><span>{undatedCount ? `${undatedCount} without creation dates excluded` : 'Based on saved creation dates'}</span></>}>{datedCount ? <AreaPlot data={data} label="Cumulative project creation trend" /> : <NetworkEmpty />}</ChartFrame>
}
export function ProjectStatusChart({ statuses }: { statuses: { label: string; value: number; color: string }[] }) {
  const total = statuses.reduce((sum, item) => sum + item.value, 0)
  const [active, setActive] = useState<number | null>(null)
  const radius = 67
  const circumference = 2 * Math.PI * radius
  return <ChartFrame title="Project Status Distribution" subtitle="Your project portfolio and development stages at a glance" icon={Donut} footer={<span>{total.toLocaleString()} projects across your workspace</span>}><div className="status-chart"><div className="donut-wrap"><svg viewBox="0 0 180 180" role="img" aria-label={`Project status: ${statuses.map(s => `${s.value} ${s.label}`).join(', ')}`}><circle cx="90" cy="90" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="16" />{statuses.map((s, index) => { const portion = total ? s.value / total * circumference : 0; const start = total ? statuses.slice(0, index).reduce((sum, item) => sum + item.value, 0) / total * circumference : 0; return s.value > 0 ? <circle key={s.label} cx="90" cy="90" r={radius} fill="none" stroke={s.color} strokeWidth={active === index ? 20 : 16} strokeDasharray={`${Math.max(0, portion - (s.value === total ? 0 : 4))} ${circumference}`} strokeDashoffset={-start} transform="rotate(-90 90 90)" tabIndex={0} role="img" aria-label={`${s.label}: ${s.value}`} onFocus={() => setActive(index)} onBlur={() => setActive(null)} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}><title>{`${s.label}: ${s.value}`}</title></circle> : null })}</svg><div className="donut-center" aria-live="polite"><strong>{active === null ? total : statuses[active].value}</strong><span>{active === null ? 'Total projects' : statuses[active].label}</span></div></div><div className="status-legend">{statuses.map((s, i) => <button key={s.label} className={active === i ? 'highlighted' : ''} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} onClick={() => setActive(active === i ? null : i)}><span className="chart-key"><i style={{ background: s.color }} />{s.label}</span><strong>{s.value}</strong><small>{total ? Math.round(s.value / total * 100) : 0}%</small></button>)}</div></div></ChartFrame>
}
export function GenerationActivityChart() {
  return <ChartFrame title="AI Generation Activity" subtitle="Generation requests during the selected period" icon={Sparkles} footer={<><span className="chart-key"><i className="series-info" />Generation requests</span><span>Awaiting AI connection</span></>}><EmptyPlot type="bar" message="No generation data available" description="Activity will appear when AI generation is connected." /></ChartFrame>
}
export function AIUsageChart() {
  return <ChartFrame title="AI Credit Consumption" subtitle="Credits consumed during the selected period" icon={Coins} footer={<><span className="chart-key"><i className="series-primary" />AI credits used</span><span>Awaiting usage connection</span></>}><EmptyPlot type="area" message="No credit usage data available" description="Connect AI billing to track your credit consumption." /></ChartFrame>
}
