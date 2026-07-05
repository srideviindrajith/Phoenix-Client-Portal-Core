import React from 'react';
import { 
  FolderKanban, 
  Receipt, 
  LifeBuoy, 
  Calendar, 
  ArrowUpRight, 
  Clock, 
  MessageSquare,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Dashboard({ 
  projects, 
  invoices, 
  tickets, 
  meetings, 
  notifications,
  setCurrentPage 
}) {
  
  // Calculate statistics
  const activeProjectsCount = projects.filter(p => p.status === 'In Progress' || p.status === 'Planning').length;
  const pendingInvoicesCount = invoices.filter(i => i.status === 'Pending').length;
  const pendingInvoicesSum = invoices
    .filter(i => i.status === 'Pending' || i.status === 'Overdue')
    .reduce((sum, inv) => sum + inv.amount, 0);
  const openTicketsCount = tickets.filter(t => t.status === 'Open' || t.status === 'In Progress').length;
  const upcomingMeetingsCount = meetings.length;

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="page-container animate-fade-in">
      {/* Welcome Banner */}
      <div className="glass-panel welcome-banner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Sparkles size={18} className="text-gradient" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--primary)', letterSpacing: '1px' }}>Phoenix AI Studio Partnership</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px' }}>Hello, Jonathan Taylor</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Welcome back to your client portal. Here's a brief status snapshot of your ongoing integrations.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setCurrentPage('projects')}>
          View Active Projects <ChevronRight size={16} />
        </button>
      </div>

      {/* Metrics Row */}
      <div className="dashboard-grid">
        <div className="glass-panel metric-card" onClick={() => setCurrentPage('projects')} style={{ cursor: 'pointer' }}>
          <div className="metric-details">
            <p className="metric-label">Active Projects</p>
            <h3 className="metric-value">{activeProjectsCount}</h3>
          </div>
          <div className="metric-icon-box">
            <FolderKanban size={22} />
          </div>
        </div>

        <div className="glass-panel metric-card" onClick={() => setCurrentPage('invoices')} style={{ cursor: 'pointer' }}>
          <div className="metric-details">
            <p className="metric-label">Pending Balance</p>
            <h3 className="metric-value" style={{ color: pendingInvoicesSum > 0 ? 'var(--warning)' : 'inherit' }}>
              {formatCurrency(pendingInvoicesSum)}
            </h3>
          </div>
          <div className="metric-icon-box" style={{ color: 'var(--warning)', background: 'var(--warning-glow)', borderColor: 'rgba(245, 158, 11, 0.2)' }}>
            <Receipt size={22} />
          </div>
        </div>

        <div className="glass-panel metric-card" onClick={() => setCurrentPage('support')} style={{ cursor: 'pointer' }}>
          <div className="metric-details">
            <p className="metric-label">Support Tickets</p>
            <h3 className="metric-value">{openTicketsCount}</h3>
          </div>
          <div className="metric-icon-box" style={{ color: 'var(--success)', background: 'var(--success-glow)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
            <LifeBuoy size={22} />
          </div>
        </div>

        <div className="glass-panel metric-card" onClick={() => setCurrentPage('meetings')} style={{ cursor: 'pointer' }}>
          <div className="metric-details">
            <p className="metric-label">Scheduled Sessions</p>
            <h3 className="metric-value">{upcomingMeetingsCount}</h3>
          </div>
          <div className="metric-icon-box" style={{ color: 'var(--info)', background: 'var(--info-glow)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
            <Calendar size={22} />
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="dashboard-sections">
        {/* Left Side: Projects and Progress */}
        <div className="glass-panel dashboard-panel">
          <div className="dashboard-panel-header">
            <h3>Project Tracking</h3>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setCurrentPage('projects')}>
              Details
            </button>
          </div>

          <div className="dashboard-project-list">
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
              <defs>
                <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>
            </svg>

            {projects.map(project => {
              // Circle path configurations
              const radius = 22;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (project.progress / 100) * circumference;

              return (
                <div key={project.id} className="project-summary-row">
                  <div className="proj-summary-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h4 className="proj-summary-title">{project.name}</h4>
                      <span className={`badge ${
                        project.status === 'In Progress' ? 'badge-info' : 
                        project.status === 'In Review' ? 'badge-warning' : 
                        project.status === 'Completed' ? 'badge-success' : 'badge-danger'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="proj-summary-category">{project.category} • End Date: {project.endDate}</p>
                    
                    {/* Linear Progress bar */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${project.progress}%` }}></div>
                      </div>
                      <span className="progress-percent-text">{project.progress}%</span>
                    </div>
                  </div>

                  {/* Circular visual representation */}
                  <div className="circular-progress-widget">
                    <svg className="circular-progress-svg">
                      <circle 
                        className="circular-progress-circle-bg" 
                        cx="27" 
                        cy="27" 
                        r={radius} 
                      />
                      <circle 
                        className="circular-progress-circle-fill" 
                        cx="27" 
                        cy="27" 
                        r={radius} 
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <span className="circular-percent-text">{project.progress}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Activity/Notifications & Invoices */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Active Notifications / Team Activity */}
          <div className="glass-panel dashboard-panel" style={{ flex: 1 }}>
            <div className="dashboard-panel-header">
              <h3>Team Updates</h3>
              <Clock size={16} style={{ color: 'var(--text-muted)' }} />
            </div>

            <div className="activity-feed">
              <div className="activity-node">
                <p className="activity-time">Today, 11:32 AM</p>
                <h4 className="activity-title">Marcus Vance</h4>
                <p className="activity-desc">Pushed LLaMA-3 streaming inference hotfixes to staging workspace endpoints.</p>
              </div>

              <div className="activity-node">
                <p className="activity-time">Today, 10:14 AM</p>
                <h4 className="activity-title">Jonathan Taylor (You)</h4>
                <p className="activity-desc">Opened high priority ticket: "VPC Peering Connection Timeout".</p>
              </div>

              <div className="activity-node">
                <p className="activity-time">Yesterday, 4:45 PM</p>
                <h4 className="activity-title">Elena Rostova</h4>
                <p className="activity-desc">Completed high-fidelity charting templates. Re-scaled layouts for mobile portrait viewpoints.</p>
              </div>
            </div>
          </div>

          {/* Pending Action Invoices */}
          <div className="glass-panel dashboard-panel">
            <div className="dashboard-panel-header">
              <h3>Awaiting Payment</h3>
              <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => setCurrentPage('invoices')}>
                View Invoices
              </button>
            </div>
            
            {invoices.filter(i => i.status === 'Pending' || i.status === 'Overdue').slice(0, 2).map(inv => (
              <div 
                key={inv.id}
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '12px', 
                  background: 'rgba(255, 255, 255, 0.01)', 
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '8px',
                  marginBottom: '10px'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{inv.number}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Due: {inv.dueDate}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: inv.status === 'Overdue' ? 'var(--danger)' : 'var(--warning)', fontSize: '0.9rem' }}>
                    {formatCurrency(inv.amount)}
                  </div>
                  <span className={`badge ${inv.status === 'Overdue' ? 'badge-danger' : 'badge-warning'}`} style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                    {inv.status}
                  </span>
                </div>
              </div>
            ))}
            {invoices.filter(i => i.status === 'Pending' || i.status === 'Overdue').length === 0 && (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '10px 0' }}>
                All clear! No pending payments.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
