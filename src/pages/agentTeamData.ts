export type TeamRole = 'plan' | 'architect' | 'design' | 'frontend' | 'backend' | 'test' | 'deploy' | 'custom'
export type TeamAgent = { id: string; name: string; role: TeamRole; description: string; capabilities: string; model: string; systemPrompt: string; enabled: boolean; custom: boolean; canvasId: string }
export type TeamSettings = { defaultModel: string; coordination: 'hybrid' | 'sequential' | 'parallel'; requireApproval: boolean }
export const defaultTeam: TeamAgent[] = [
  { id:'product-strategist',name:'Product Strategist',role:'plan',description:'Turns your vision into requirements, user stories, and a development roadmap.',capabilities:'Product Spec, User Journeys, Backlog',model:'',systemPrompt:'Understand the product vision, define user requirements, and create an actionable development roadmap.',enabled:false,custom:false,canvasId:'product-strategist' },
  { id:'system-architect',name:'System Architect',role:'architect',description:'Plans the application architecture, database schemas, APIs, and data models.',capabilities:'System Design, API Blueprints, Tech Stack',model:'',systemPrompt:'Design a scalable system architecture with clear APIs, data models, and technology choices.',enabled:true,custom:false,canvasId:'architect' },
  { id:'ui-ux-designer',name:'UI/UX Designer',role:'design',description:'Shapes user journeys, wireframes, component design, and visual styling.',capabilities:'Wireframing, Design Systems, Accessibility',model:'',systemPrompt:'Design accessible user journeys, wireframes, and a consistent visual system around the application requirements.',enabled:false,custom:false,canvasId:'ui-ux-designer' },
  { id:'frontend-developer',name:'Frontend Developer',role:'frontend',description:'Builds responsive, interactive client interfaces, components, and state logic.',capabilities:'React, Next.js, Tailwind, TypeScript',model:'',systemPrompt:'Implement accessible, responsive frontend interfaces and connect them to typed backend services.',enabled:true,custom:false,canvasId:'developer' },
  { id:'backend-developer',name:'Backend Developer',role:'backend',description:'Creates secure APIs, business logic, databases, and microservices.',capabilities:'Node.js, Python, PostgreSQL, Redis',model:'',systemPrompt:'Develop secure backend APIs, reliable business logic, and efficient database access with clear contracts.',enabled:true,custom:false,canvasId:'backend-developer' },
  { id:'qa-engineer',name:'QA Engineer',role:'test',description:'Generates test suites, checks user journeys, finds bugs, and validates fixes.',capabilities:'Unit Tests, Integration Tests, Playwright',model:'',systemPrompt:'Verify core business rules and user workflows, report reproducible defects, and confirm fixes.',enabled:true,custom:false,canvasId:'tester' },
  { id:'devops-engineer',name:'DevOps Engineer',role:'deploy',description:'Orchestrates containerization, CI/CD pipelines, cloud deployment, and monitoring.',capabilities:'Docker, CI/CD, Release Checks, Monitoring',model:'',systemPrompt:'Prepare reproducible builds, release configuration, and deployment checks. Require approval before production release.',enabled:false,custom:false,canvasId:'deployer' },
]
export const defaultTeamSettings: TeamSettings = { defaultModel:'',coordination:'hybrid',requireApproval:true }
export function loadTeam(): TeamAgent[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem('comind-ai-team') || 'null')
    if (Array.isArray(data) && data.length >= defaultTeam.length && data.every(a => a && ['id','name','description','capabilities','model','systemPrompt','canvasId'].every(key => typeof a[key] === 'string') && ['plan','architect','design','frontend','backend','test','deploy','custom'].includes(a.role) && typeof a.enabled === 'boolean' && typeof a.custom === 'boolean') && new Set(data.map(a => a.id)).size === data.length && defaultTeam.every(a => data.some(saved => saved.id === a.id && !saved.custom))) return data
  } catch { /* Keep the built-in roles available if storage cannot be read. */ }
  return structuredClone(defaultTeam)
}
export function loadTeamSettings(): TeamSettings {
  try {
    const saved = JSON.parse(localStorage.getItem('comind-team-settings') || 'null')
    if (saved && typeof saved.defaultModel === 'string' && ['hybrid','sequential','parallel'].includes(saved.coordination) && typeof saved.requireApproval === 'boolean') return saved
  } catch { /* Fall back to local configuration defaults. */ }
  return { ...defaultTeamSettings }
}
