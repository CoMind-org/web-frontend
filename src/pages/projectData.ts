import type { Project } from '../components/ProjectCard';
export const sampleProjects: Project[] = [
    { id: 'storefront', name: 'Storefront', description: 'An online store with product discovery, checkout, and order management.', lastActive: '2 hours ago', status: 'Ready', stack: 'Full-stack web app', color: 'accent' },
    { id: 'teamflow', name: 'Teamflow', description: 'A collaborative workspace for projects, tasks, and team conversations.', lastActive: '5 hours ago', status: 'Building', stack: 'Full-stack web app', color: 'blue' },
    { id: 'bookly', name: 'Bookly', description: 'A booking platform for appointments, availability, and customer management.', lastActive: 'Yesterday', status: 'Draft', stack: 'Full-stack web app', color: 'accent' },
];
export function getProjects(): Project[] {
    try {
        const saved: unknown = JSON.parse(localStorage.getItem('comind-projects') || 'null');
        if (Array.isArray(saved) && saved.every(p => p && typeof p.id === 'string' && typeof p.name === 'string' && typeof p.description === 'string' && typeof p.stack === 'string' && typeof p.lastActive === 'string' && ['Ready', 'Building', 'Draft'].includes(p.status)))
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
