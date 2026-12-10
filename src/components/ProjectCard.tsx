import { ArrowUpRight, Clock3, PanelsTopLeft } from 'lucide-react';
export type Project = {
    id: string;
    createdAt?: string;
    name: string;
    description: string;
    lastActive: string;
    status: 'Ready' | 'Building' | 'Draft';
    stack: string;
    color: string;
};
export default function ProjectCard({ project: p, onOpen }: {
    project: Project;
    onOpen: () => void;
}) {
    return <button className="project-card" onClick={onOpen}><div className="card-top"><span className={`project-icon ${p.color}`}><PanelsTopLeft size={23}/></span><span className={`status-badge ${p.status.toLowerCase()}`}><i />{p.status === 'Ready' ? 'Ready for review' : p.status}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="tags"><span>{p.stack}</span><span>Frontend + Backend</span></div><div className="card-footer"><span><Clock3 size={12}/>{p.lastActive}</span><span>Open workspace<ArrowUpRight size={14}/></span></div></button>;
}
