import React from 'react';
import { 
  Users, 
  CalendarRange, 
  CheckCircle2, 
  Circle, 
  Activity, 
  FileText, 
  Flame 
} from 'lucide-react';

export default function Projects({ projects, updateProjectProgress }) {
  
  return (
    <div className="page-container animate-fade-in">
      <div className="projects-header-row">
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '6px' }}>My Projects</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Monitor milestones, adjust progress simulation, and track deliverables in real-time.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          
          return (
            <div key={project.id} className="glass-panel project-card">
              {/* Card Header */}
              <div className="project-card-header">
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {project.category}
                  </span>
                  <h3 className="project-title" style={{ marginTop: '4px' }}>{project.name}</h3>
                </div>
                <span className={`badge ${
                  project.status === 'In Progress' ? 'badge-info' : 
                  project.status === 'In Review' ? 'badge-warning' : 
                  project.status === 'Completed' ? 'badge-success' : 'badge-danger'
                }`}>
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p className="project-desc">{project.description}</p>

              {/* Progress Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Overall Progress</span>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)' }}>{project.progress}%</span>
                </div>
                <div className="progress-bar-bg" style={{ height: '8px' }}>
                  <div className="progress-bar-fill" style={{ width: `${project.progress}%` }}></div>
                </div>
                
                {/* Client Interactive Progress Simulator */}
                <div className="slider-adjuster">
                  <label htmlFor={`slider-${project.id}`}>Simulate Progress:</label>
                  <input 
                    id={`slider-${project.id}`}
                    type="range" 
                    min="0" 
                    max="100" 
                    value={project.progress} 
                    onChange={(e) => updateProjectProgress(project.id, parseInt(e.target.value))}
                    className="slider-range-input"
                  />
                </div>
              </div>

              {/* Delivery Timeline Tracker */}
              <div className="timeline-tracker">
                <div className="timeline-line"></div>
                {/* Calculate timeline active state */}
                {project.timeline.map((step, idx) => {
                  let stepStatusClass = 'pending';
                  if (step.status === 'completed') {
                    stepStatusClass = 'completed';
                  } else if (step.status === 'active') {
                    stepStatusClass = 'active';
                  }

                  return (
                    <div key={idx} className={`timeline-node ${stepStatusClass}`}>
                      <div className={`timeline-dot ${stepStatusClass}`}></div>
                      <span className="timeline-label" style={{ fontSize: '0.6rem' }}>{step.name}</span>
                      <span style={{ fontSize: '0.55rem', color: 'var(--text-muted)', marginTop: '2px' }}>{step.date}</span>
                    </div>
                  );
                })}
              </div>

              {/* Milestones Checklist */}
              <div className="milestones-section">
                <h4 className="milestone-title">Key Milestones</h4>
                <ul className="milestone-list">
                  {project.milestones.map((ms) => (
                    <li key={ms.id} className="milestone-item">
                      <div className="milestone-name-row">
                        {ms.status === 'completed' ? (
                          <CheckCircle2 size={15} style={{ color: 'var(--success)' }} />
                        ) : (
                          <Circle size={15} style={{ color: 'var(--text-muted)' }} />
                        )}
                        <span style={{ 
                          color: ms.status === 'completed' ? 'var(--text-primary)' : 'var(--text-secondary)',
                          textDecoration: ms.status === 'completed' ? 'line-through' : 'none',
                          opacity: ms.status === 'completed' ? 0.75 : 1
                        }}>
                          {ms.name}
                        </span>
                      </div>
                      <span className="milestone-date">{ms.date}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer */}
              <div className="project-card-footer">
                <div className="project-team" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={14} style={{ color: 'var(--primary)' }} />
                  <span style={{ fontSize: '0.78rem' }}>{project.team.join(', ')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <CalendarRange size={12} />
                  <span>Due Aug 2026</span>
                </div>
              </div>

              {/* Task Notes / Live Status */}
              {project.taskNotes && (
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.01)', 
                  border: '1px solid rgba(255, 255, 255, 0.03)', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  fontSize: '0.78rem',
                  lineHeight: '140%',
                  color: 'var(--text-secondary)',
                  borderLeft: '3px solid var(--primary)'
                }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>Dev Note:</strong>
                  {project.taskNotes}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
