import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AgentStudio from './pages/AgentStudio';
import AgentTeam from './pages/AgentTeam';
import Applications from './pages/Applications';
import Landing from './pages/Landing';
import ProjectWorkspace from './pages/ProjectWorkspace';
import Resources from './pages/Resources';
import NotFound from './pages/NotFound';
import { workspaceSections } from './routes/workspace';
function ApplicationPage() { const { search } = useLocation(); return <Applications key={search} />; }
function AgentStudioPage() { const { search } = useLocation(); return <AgentStudio key={search} />; }
function AgentTeamPage() { const { search } = useLocation(); return <AgentTeam key={search} />; }
export default function App() {
    return <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<ApplicationPage />} />
        <Route path="/projects/:id" element={<ProjectWorkspace />} />
        {Object.keys(workspaceSections).map(section =>
            <Route key={section} path={`/projects/:id/${section}`} element={<ProjectWorkspace />} />
        )}
        <Route path="/templates" element={<Resources />} />
        <Route path="/agent-studio" element={<AgentStudioPage />} />
        <Route path="/agents" element={<AgentTeamPage />} />
        <Route path="/welcome" element={<Landing />} />
        <Route path="*" element={<NotFound />} />
    </Routes>;
}
 
