import type { Project } from '../components/ProjectCard'
export type TrendPoint = { label: string; value: number }

/** Cumulative project counts by calendar day in the user's local timezone. */
export function projectGrowth(projects: Project[], days: number, now = new Date()): TrendPoint[] {
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const dated = projects.flatMap(project => {
    if (!project.createdAt) return []
    const date = new Date(project.createdAt)
    return Number.isNaN(date.getTime()) ? [] : [date]
  })
  return Array.from({ length: days }, (_, index) => {
    const day = new Date(end)
    day.setDate(day.getDate() - days + 1 + index)
    const nextDay = new Date(day)
    nextDay.setDate(nextDay.getDate() + 1)
    return {
      label: day.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      value: dated.filter(date => date < nextDay && date <= now).length,
    }
  })
}
