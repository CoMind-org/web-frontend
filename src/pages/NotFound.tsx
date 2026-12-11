import { Link } from 'react-router-dom';
import { ArrowLeft, FileQuestion } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function NotFound() {
  return <div className="app-shell"><Sidebar /><div className="main-shell"><Navbar />
    <main className="main-content"><div className="application-detail-state">
      <FileQuestion size={32} /><h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="primary-button" to="/dashboard"><ArrowLeft size={16} />Back to dashboard</Link>
    </div></main>
  </div></div>;
}
