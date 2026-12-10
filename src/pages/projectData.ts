import type { Project } from '../components/ProjectCard';
export const sampleProjects: Project[] = [
  { id: 'storefront', name: 'TaskFlow Realtime API', description: 'A collaborative task management application with live team updates.', lastActive: '12m ago', status: 'Building', stack: 'Full-stack web app', color: 'blue', example: true, technologies: ['TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'], assignedAgents: [{name:'Alex',role:'Architect'},{name:'Maya',role:'Developer'},{name:'Jamie',role:'Tester'},{name:'Sam',role:'DevOps'}], tests:{passed:14,total:14}, activity:'Drafting API specs' },
  { id: 'teamflow', name: 'AuditPro Billing Engine', description: 'Billing, invoicing, and audit workflows for business teams.', lastActive: '2h ago', status: 'Deployed', stack: 'Full-stack web app', color: 'green', example: true, technologies: ['Python','FastAPI','React','Docker'], assignedAgents: [{name:'Alex',role:'Auditor'},{name:'Maya',role:'Backend Lead'},{name:'Jamie',role:'QA'},{name:'Sam',role:'Deployer'},{name:'Taylor',role:'Security'}], uptime:'99.98%', deploymentLabel:'auditpro.comind.app' },
  { id: 'bookly', name: 'SanuCeylon Portal', description: 'A customer portal with a responsive interface and connected data services.', lastActive: 'Yesterday', status: 'Ready', stack: 'Full-stack web app', color: 'accent', example: true, technologies: ['Next.js','Tailwind CSS','PostgreSQL'], assignedAgents: [{name:'Maya',role:'UI/UX'},{name:'Jamie',role:'Frontend'},{name:'Taylor',role:'QA Tester'}], reviewScore:98, tests:{passed:28,total:28} },
];
let sessionProjects: Project[] | null = null;
export function saveProjects(projects: Project[]): void {
    try { localStorage.setItem('comind-projects', JSON.stringify(projects)); sessionProjects = null; }
    catch { sessionProjects = projects; }
}
export function getProjects(): Project[] {
    if (sessionProjects) return sessionProjects;
    try {
        const saved: unknown = JSON.parse(localStorage.getItem('comind-projects') || 'null');
        if (Array.isArray(saved) && saved.every(p => p && typeof p.id === 'string' && typeof p.name === 'string' && typeof p.description === 'string' && typeof p.stack === 'string' && typeof p.lastActive === 'string' && ['Ready', 'Building', 'Draft', 'Deployed'].includes(p.status)))
            return saved;
    }
    catch { /* Fall back to examples when local storage is unavailable. */ }
    return sampleProjects;
}
export const templates = [
    { name: 'Online store', category: 'Commerce', idea: 'Build an online store with a product catalog, search, shopping cart, checkout, customer accounts, and an order management dashboard.' },
    { name: 'Team workspace', category: 'Productivity', idea: 'Build a team workspace with project boards, tasks, comments, member roles, deadlines, and a dashboard for team progress.' },
    { name: 'Booking platform', category: 'Services', idea: 'Build an appointment booking platform with service listings, staff availability, a booking calendar, customer accounts, and a business dashboard.' },
    { name: 'Learning platform', category: 'Education', idea: 'Build a learning platform with course discovery, lesson pages, student enrollment, progress tracking, and an instructor dashboard.' },
];
export const agents = [
    { name: 'Product strategist', role: 'Turns your vision into requirements and a development plan.', stage: 'Plan' },
    { name: 'System architect', role: 'Plans the application structure and data models.', stage: 'Architect' },
    { name: 'UI/UX designer', role: 'Shapes user journeys, screens, and visual design.', stage: 'Design' },
    { name: 'Frontend developer', role: 'Builds responsive, interactive interfaces.', stage: 'Develop' },
    { name: 'Backend developer', role: 'Creates APIs, business logic, and data services.', stage: 'Develop' },
    { name: 'QA engineer', role: 'Tests workflows, finds issues, and verifies fixes.', stage: 'Test' },
    { name: 'DevOps engineer', role: 'Prepares the application for deployment.', stage: 'Deploy' },
];
