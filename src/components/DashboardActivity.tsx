import { useState } from 'react'
import type { ComponentProps } from 'react'
import { AIUsageChart, GenerationActivityChart, ProjectGrowthChart } from './DashboardCharts'
export default function DashboardActivity(props: ComponentProps<typeof ProjectGrowthChart>) {
  const [view, setView] = useState('All Projects')
  return <div className="reference-activity"><div className="activity-view-tabs" aria-label="Activity metric">{['All Projects', 'Agent Activity', 'AI Credits'].map(item => <button key={item} aria-pressed={view === item} className={view === item ? 'selected' : ''} onClick={() => setView(item)}>{item}</button>)}</div>{view === 'All Projects' ? <ProjectGrowthChart {...props} /> : view === 'Agent Activity' ? <GenerationActivityChart /> : <AIUsageChart />}</div>
}
