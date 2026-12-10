export type StudioAgent = { id: string; name: string; kind: 'architect' | 'developer' | 'tester' | 'deployer' | 'specialist'; description: string; model: string; role: string; tools: string[]; x: number; y: number }
export type StudioWorkflow = { name: string; prompt: string; agents: StudioAgent[]; connections: { from: string; to: string }[] }
export const studioTools = [
  { name: 'GitHub API', description: 'Source control and repository operations.', category: 'Development' },
  { name: 'TypeScript Sandbox', description: 'Isolated TypeScript execution.', category: 'Execution' },
  { name: 'Code Quality Linters', description: 'Static analysis and code checks.', category: 'Quality' },
  { name: 'Terminal / Bash', description: 'Command execution in a project environment.', category: 'Execution' },
  { name: 'Web Search', description: 'Research and documentation lookup.', category: 'Research' },
  { name: 'Python Sandbox', description: 'Isolated Python execution.', category: 'Execution' },
  { name: 'Docker', description: 'Container builds and packaging.', category: 'Deployment' },
  { name: 'Sentry', description: 'Application error monitoring.', category: 'Monitoring' },
]
export const initialWorkflow: StudioWorkflow = {
  name: 'Software Development Pipeline',
  prompt: 'Build a collaborative task management application with team workspaces and real-time updates.',
  agents: [
    { id: 'architect', name: 'Architect Agent', kind: 'architect', description: 'System planning & specifications', model: 'Not configured', role: 'Define requirements, system architecture, technology choices, and database models. Give the development team a clear implementation plan.', tools: ['Web Search'], x: 220, y: 145 },
    { id: 'developer', name: 'Code Generator Agent', kind: 'developer', description: 'Frontend & backend development', model: 'Not configured', role: 'Implement a maintainable full-stack application from the approved architecture. Focus on accessible interfaces, typed APIs, and clear business logic.', tools: ['GitHub API', 'TypeScript Sandbox', 'Code Quality Linters'], x: 50, y: 285 },
    { id: 'tester', name: 'Test Engineer Agent', kind: 'tester', description: 'Integration & unit tests', model: 'Not configured', role: 'Evaluate core user journeys and frontend/backend integration. Report defects with reproducible steps and verify fixes.', tools: ['Terminal / Bash', 'Code Quality Linters'], x: 390, y: 285 },
    { id: 'deployer', name: 'Deployment Orchestrator', kind: 'deployer', description: 'Release preparation & staging', model: 'Not configured', role: 'Prepare containers, environment configuration, and release checks. Deploy only after tests pass and a production provider is connected.', tools: ['Docker', 'Terminal / Bash'], x: 220, y: 555 },
  ],
  connections: [{ from: 'prompt', to: 'architect' }, { from: 'architect', to: 'developer' }, { from: 'architect', to: 'tester' }, { from: 'developer', to: 'review' }, { from: 'tester', to: 'review' }, { from: 'review', to: 'deployer' }],
}
export function loadWorkflow(storageKey = 'comind-agent-workflow', starter = initialWorkflow): StudioWorkflow {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (!saved || typeof saved !== 'object') return structuredClone(starter)
    const data = saved as StudioWorkflow
    if (typeof data.name !== 'string' || typeof data.prompt !== 'string' || !Array.isArray(data.agents) || !Array.isArray(data.connections)) return structuredClone(starter)
    const valid = data.agents.every(a => a && typeof a.id === 'string' && !['prompt', 'review'].includes(a.id) && typeof a.name === 'string' && typeof a.description === 'string' && typeof a.model === 'string' && typeof a.role === 'string' && ['architect', 'developer', 'tester', 'deployer', 'specialist'].includes(a.kind) && Array.isArray(a.tools) && a.tools.every(t => typeof t === 'string') && Number.isFinite(a.x) && Number.isFinite(a.y))
    const ids = new Set(['prompt', 'review', ...data.agents.map(a => a.id)])
    if (valid && ids.size === data.agents.length + 2 && data.connections.every(c => c && typeof c.from === 'string' && typeof c.to === 'string' && ids.has(c.from) && ids.has(c.to))) return data
  } catch { /* Use a starter workflow when browser storage is unavailable. */ }
  return structuredClone(starter)
}
export function validateWorkflow(workflow: StudioWorkflow): { label: string; passed: boolean }[] {
  const ids = new Set(['prompt', 'review', ...workflow.agents.map(a => a.id)])
  const reached = new Set(['prompt'])
  for (let i = 0; i <= ids.size; i++) for (const edge of workflow.connections) if (reached.has(edge.from)) reached.add(edge.to)
  const indegree = new Map([...ids].map(id => [id, 0]))
  for (const edge of workflow.connections) if (ids.has(edge.to) && ids.has(edge.from)) indegree.set(edge.to, (indegree.get(edge.to) || 0) + 1)
  const queue = [...ids].filter(id => indegree.get(id) === 0)
  let visited = 0
  while (queue.length) {
    const node = queue.shift()!
    visited++
    for (const edge of workflow.connections.filter(c => c.from === node && ids.has(c.to))) {
      const count = (indegree.get(edge.to) || 0) - 1
      indegree.set(edge.to, count)
      if (count === 0) queue.push(edge.to)
    }
  }
  return [
    { label: 'A user specification is provided', passed: !!workflow.prompt.trim() },
    { label: 'At least one agent is configured', passed: workflow.agents.length > 0 },
    { label: 'Agent names and system roles are defined', passed: workflow.agents.length > 0 && workflow.agents.every(a => !!a.name.trim() && !!a.role.trim()) },
    { label: 'LLM model identifiers have been provided', passed: workflow.agents.length > 0 && workflow.agents.every(a => !!a.model.trim() && a.model !== 'Not configured') },
    { label: 'Connections reference valid workflow nodes', passed: workflow.connections.every(c => ids.has(c.from) && ids.has(c.to) && c.from !== c.to) },
    { label: 'Every agent is reachable from the user specification', passed: workflow.agents.length > 0 && workflow.agents.every(a => reached.has(a.id)) },
    { label: 'Execution paths have no unbounded cycles', passed: visited === ids.size },
    { label: 'A deployment role is reachable in the workflow', passed: workflow.agents.some(a => a.kind === 'deployer' && reached.has(a.id)) },
  ]
}
