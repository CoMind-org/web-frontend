import React from 'react';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing-container">
      {/* Background Elements */}
      <div className="landing-bg-elements"></div>
      
      {/* Network Lines SVG Background */}
      <svg className="network-lines" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <defs>
          <pattern id="network" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 100" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1"/>
            <path d="M 0 0 L 100 100" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1"/>
            <circle cx="50" cy="50" r="1.5" fill="rgba(59, 130, 246, 0.5)" />
            <circle cx="0" cy="100" r="1.5" fill="rgba(59, 130, 246, 0.5)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#network)" />
      </svg>

      {/* Navbar */}
      <nav className="landing-nav">
        <div className="landing-logo">
          {/* Logo Placeholder - assuming a simple icon since I can't load the real image correctly */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 2L2 9L16 16L30 9L16 2Z" fill="#3B82F6"/>
            <path d="M2 23L16 30L30 23V9L16 16L2 9V23Z" fill="#1D4ED8"/>
          </svg>
          CoMind
        </div>
        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#docs">Docs</a>
          <button className="landing-btn-outline">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <h1 className="landing-title">
          <span className="highlight">CoMind:</span> <span className="light-text">Create Your<br />Backend by Chatting</span>
        </h1>
        <p className="landing-subtitle">
          Unlock the power of your ideas. A Multi-Agent AI system that designs,<br />
          codes, and delivers your backend from a simple conversation.
        </p>
      </section>

      {/* Visuals Section */}
      <section className="landing-visuals">
        {/* Chat UI Card (Left) */}
        <div className="chat-card">
          <div className="chat-message">
            <div className="chat-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </div>
            <div className="chat-content">
              <div className="chat-sender">User:</div>
              <div className="chat-text">I need a REST API for a task management app.</div>
            </div>
          </div>

          <div className="chat-message">
            <div className="chat-avatar comind">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 12 2.1 7.1"></path><path d="M12 12l9.9 4.9"></path></svg>
            </div>
            <div className="chat-content">
              <div className="chat-sender">CoMind Agent:</div>
              <div className="chat-text">I understand. What key features should it have? For example, user accounts, task creation, project teams?</div>
            </div>
          </div>

          <div className="chat-message">
            <div className="chat-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </div>
            <div className="chat-content">
              <div className="chat-sender">User:</div>
              <div className="chat-text">Yes, user accounts with roles, task CRUD, and project assignments.</div>
            </div>
          </div>

          <div className="chat-message">
            <div className="chat-avatar comind">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 12 2.1 7.1"></path><path d="M12 12l9.9 4.9"></path></svg>
            </div>
            <div className="chat-content">
              <div className="chat-sender">CoMind Agent:</div>
              <div className="chat-text">Processing...<br />Architecture designing, Database schema creating,<br />Code generation initiating...</div>
            </div>
          </div>
        </div>

        {/* Conceptual Dashboard (Right Top) */}
        <div className="dashboard-card">
          <div className="dashboard-header">
            <span>Conceptual dashboard</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
          </div>
          
          <div className="dashboard-grid">
            <div className="agent-card">
              <div className="agent-header">
                <svg className="agent-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                Architect Agent
              </div>
              <div className="agent-statuses">
                <div className="status-badge status-success">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Success
                </div>
                <div className="status-badge status-success">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Success
                </div>
              </div>
            </div>

            <div className="agent-card">
              <div className="agent-header">
                <svg className="agent-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
                DB Agent
              </div>
              <div className="agent-statuses">
                <div className="status-badge status-success">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Success
                </div>
                <div className="status-badge status-progress">
                  In Progress
                </div>
              </div>
            </div>

            <div className="agent-card">
              <div className="agent-header">
                <svg className="agent-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                Code Agent
              </div>
              <div className="agent-statuses">
                <div className="status-badge status-success">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Success
                </div>
                <div className="status-badge status-progress">
                  In Progress
                </div>
              </div>
            </div>

            <div className="agent-card">
              <div className="agent-header">
                <svg className="agent-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                Deploy Agent
              </div>
              <div className="agent-statuses">
                <div className="status-badge status-success">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Success
                </div>
                <div className="status-badge status-progress">
                  In Progress
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Code View (Right Bottom) */}
        <div className="code-card">
          <div className="code-header">
            <div className="mac-btn red"></div>
            <div className="mac-btn yellow"></div>
            <div className="mac-btn green"></div>
          </div>
          <div className="code-body">
            <div className="code-sidebar">
              <div style={{color: '#60a5fa', marginBottom: '0.5rem', fontSize: '0.7rem'}}>File Browser</div>
              <div style={{color: '#94a3b8', fontSize: '0.65rem', marginBottom: '0.2rem'}}>📁 routes</div>
              <div style={{color: '#94a3b8', fontSize: '0.65rem', marginLeft: '0.5rem', marginBottom: '0.2rem'}}>📄 tasks.js</div>
              <div style={{color: '#94a3b8', fontSize: '0.65rem', marginLeft: '0.5rem'}}>📄 users.js</div>
            </div>
            <div className="code-content">
              <span style={{color: '#c678dd'}}>import</span> express <span style={{color: '#c678dd'}}>from</span> <span style={{color: '#98c379'}}>'express'</span>;<br/>
              <span style={{color: '#c678dd'}}>import</span> Task <span style={{color: '#c678dd'}}>from</span> <span style={{color: '#98c379'}}>'../models/Task'</span>;<br/><br/>
              <span style={{color: '#c678dd'}}>const</span> router = express.Router();<br/><br/>
              <span style={{color: '#5c6370'}}>// Get all tasks</span><br/>
              router.get(<span style={{color: '#98c379'}}>'/'</span>, <span style={{color: '#c678dd'}}>async</span> (req, res) =&gt; {'{'}<br/>
              &nbsp;&nbsp;<span style={{color: '#c678dd'}}>try</span> {'{'}<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{color: '#c678dd'}}>const</span> tasks = <span style={{color: '#c678dd'}}>await</span> Task.find();<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;res.json(tasks);<br/>
              &nbsp;&nbsp;{'}'} <span style={{color: '#c678dd'}}>catch</span> (err) {'{'}<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;res.status(<span style={{color: '#d19a66'}}>500</span>).json({'{'} message: err.message {'}'});<br/>
              &nbsp;&nbsp;{'}'}<br/>
              {'}'});
            </div>
          </div>
        </div>

        {/* Floating Action Buttons */}
        <div className="action-buttons">
          <button className="glow-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Download Backend
          </button>
          <button className="glow-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            Deploy
          </button>
        </div>
      </section>

      {/* Decorative Star */}
      <svg className="star-icon" width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </svg>
    </div>
  );
}
