import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import Landing from './pages/Landing';
import ProjectWorkspace from './pages/ProjectWorkspace';
import Resources from './pages/Resources';
function ApplicationPage() { const { search } = useLocation(); return <Applications key={search} />; }
export default function App() {
    return <Routes><Route path="/" element={<Navigate to="/dashboard" replace/>}/><Route path="/dashboard" element={<Dashboard />}/><Route path="/projects" element={<ApplicationPage />}/><Route path="/projects/:id" element={<ProjectWorkspace />}/><Route path="/templates" element={<Resources />}/><Route path="/agents" element={<Resources team/>}/><Route path="/welcome" element={<Landing />}/><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes>;
}
