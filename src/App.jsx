import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  LayoutDashboard, 
  FolderKanban, 
  FileText, 
  Receipt, 
  LifeBuoy, 
  Calendar, 
  User, 
  MessageSquare, 
  Bell, 
  LogOut, 
  Send, 
  X, 
  Menu,
  ChevronRight,
  Bot
} from 'lucide-react';

// Import Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Files from './pages/Files';
import Invoices from './pages/Invoices';
import Support from './pages/Support';
import Meetings from './pages/Meetings';
import Profile from './pages/Profile';

// Import Initial Data Structures
import {
  INITIAL_PROJECTS,
  INITIAL_INVOICES,
  INITIAL_TICKETS,
  INITIAL_FILES,
  INITIAL_MEETINGS,
  INITIAL_CHAT,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE
} from './utils/mockData';

export default function App() {
  // Page routing state
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  // Authentication states
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('phx_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Global app states with localStorage recovery
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('phx_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('phx_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('phx_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem('phx_files');
    return saved ? JSON.parse(saved) : INITIAL_FILES;
  });

  const [meetings, setMeetings] = useState(() => {
    const saved = localStorage.getItem('phx_meetings');
    return saved ? JSON.parse(saved) : INITIAL_MEETINGS;
  });

  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('phx_chat');
    return saved ? JSON.parse(saved) : INITIAL_CHAT;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('phx_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('phx_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  // Right Drawer toggle & active tab state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerActiveTab, setDrawerActiveTab] = useState('chat'); // 'chat' or 'alerts'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [typedDrawerChat, setTypedDrawerChat] = useState('');

  // Sync to localStorage
  useEffect(() => {
    if (user) localStorage.setItem('phx_user', JSON.stringify(user));
    else localStorage.removeItem('phx_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('phx_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('phx_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('phx_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('phx_files', JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    localStorage.setItem('phx_meetings', JSON.stringify(meetings));
  }, [meetings]);

  useEffect(() => {
    localStorage.setItem('phx_chat', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('phx_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('phx_profile', JSON.stringify(profile));
  }, [profile]);

  // Auth Handlers
  const handleLogin = (userInfo) => {
    setUser(userInfo);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.clear();
  };

  // State Modifiers
  const updateProjectProgress = (id, newProgress) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        // Automatically determine status based on progress
        let newStatus = p.status;
        if (newProgress === 100) newStatus = 'Completed';
        else if (newProgress >= 90) newStatus = 'In Review';
        else if (newProgress > 0) newStatus = 'In Progress';
        else newStatus = 'Planning';

        // Adjust milestones based on progress milestones
        const updatedMilestones = p.milestones.map((ms, idx) => {
          const milestoneStep = 100 / p.milestones.length;
          const status = (newProgress >= (idx + 1) * milestoneStep) ? 'completed' : 'pending';
          return { ...ms, status };
        });

        // Adjust timeline nodes
        const updatedTimeline = p.timeline.map((step, idx) => {
          const stepPercent = 100 / p.timeline.length;
          let status = 'upcoming';
          if (newProgress >= (idx + 1) * stepPercent) {
            status = 'completed';
          } else if (newProgress > idx * stepPercent) {
            status = 'active';
          }
          return { ...step, status };
        });

        return { 
          ...p, 
          progress: newProgress, 
          status: newStatus,
          milestones: updatedMilestones,
          timeline: updatedTimeline
        };
      }
      return p;
    }));
  };

  const addTicket = (newTicket) => {
    setTickets(prev => [newTicket, ...prev]);
    
    // Add notification
    addNotification({
      id: `n-${Date.now()}`,
      type: 'support',
      text: `Support Ticket opened: "${newTicket.title}"`,
      time: 'Just now',
      read: false
    });
  };

  const addMessageToTicket = (ticketId, message) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          messages: [...t.messages, message]
        };
      }
      return t;
    }));
  };

  const uploadFile = (newFile) => {
    setFiles(prev => [newFile, ...prev]);

    addNotification({
      id: `n-${Date.now()}`,
      type: 'project',
      text: `New document uploaded: "${newFile.name}"`,
      time: 'Just now',
      read: false
    });
  };

  const deleteFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const addMeeting = (newMeeting) => {
    setMeetings(prev => [newMeeting, ...prev]);

    addNotification({
      id: `n-${Date.now()}`,
      type: 'meeting',
      text: `New review call booked: "${newMeeting.title}"`,
      time: 'Just now',
      read: false
    });
  };

  const addNotification = (noti) => {
    setNotifications(prev => [noti, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleSendDrawerChat = (e) => {
    e.preventDefault();
    if (!typedDrawerChat.trim()) return;

    const chatText = typedDrawerChat;
    const newMsg = {
      id: `c-${Date.now()}`,
      sender: 'Jonathan Taylor',
      text: chatText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      project: projects[0]?.name || 'Global'
    };

    setChatMessages(prev => [...prev, newMsg]);
    setTypedDrawerChat('');

    // Simulated internal team developer reply
    setTimeout(() => {
      let replyText = "";
      const lower = chatText.toLowerCase();
      let replier = "Dr. Sarah Chen";

      if (lower.includes('staging') || lower.includes('key') || lower.includes('deploy')) {
        replier = "Marcus Vance (Backend Dev)";
        replyText = "Verified on staging logs. The keys loaded correctly. I'll monitor the API pipeline logs.";
      } else if (lower.includes('chart') || lower.includes('style') || lower.includes('ui')) {
        replier = "Elena Rostova (Lead UX Designer)";
        replyText = "I see. The canvas width fits now. I pushed the CSS fix for mobile devices. Let me know if that renders correctly.";
      } else {
        replyText = "Thanks for the feedback, Jonathan. We are compiling the details in our sprint logs and will updates during the sync session.";
      }

      setChatMessages(prev => [...prev, {
        id: `c-rep-${Date.now()}`,
        sender: replier,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        project: projects[0]?.name || 'Global'
      }]);

      // Trigger a live browser alert notification in background
      addNotification({
        id: `n-${Date.now()}`,
        type: 'chat',
        text: `New chat message from ${replier}`,
        time: 'Just now',
        read: false
      });
    }, 1500);
  };

  // If not logged in, show login page
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Get count of unread notifications
  const unreadNotiCount = notifications.filter(n => !n.read).length;

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="app-sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Flame size={18} fill="#fff" />
          </div>
          <span className="sidebar-logo-text text-gradient">PHOENIX PORTAL</span>
        </div>

        <nav style={{ flex: 1 }}>
          <ul className="sidebar-menu">
            <li>
              <button 
                className={`menu-item ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('dashboard'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </button>
            </li>
            <li>
              <button 
                className={`menu-item ${currentPage === 'projects' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('projects'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <FolderKanban size={18} />
                <span>My Projects</span>
              </button>
            </li>
            <li>
              <button 
                className={`menu-item ${currentPage === 'files' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('files'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <FileText size={18} />
                <span>Files & Documents</span>
              </button>
            </li>
            <li>
              <button 
                className={`menu-item ${currentPage === 'invoices' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('invoices'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <Receipt size={18} />
                <span>Invoices</span>
              </button>
            </li>
            <li>
              <button 
                className={`menu-item ${currentPage === 'support' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('support'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <LifeBuoy size={18} />
                <span>Support Tickets</span>
              </button>
            </li>
            <li>
              <button 
                className={`menu-item ${currentPage === 'meetings' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('meetings'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <Calendar size={18} />
                <span>Meetings</span>
              </button>
            </li>
            <li>
              <button 
                className={`menu-item ${currentPage === 'profile' ? 'active' : ''}`}
                onClick={() => { setCurrentPage('profile'); setIsDrawerOpen(false); }}
                style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left' }}
              >
                <User size={18} />
                <span>Profile Settings</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* User profile footer info */}
        <div className="sidebar-footer">
          <div className="user-profile-badge">
            <div className="user-avatar">JT</div>
            <div className="user-info">
              <div className="user-name">{user.name}</div>
              <div className="user-role">{user.company}</div>
            </div>
            <button className="btn-logout" title="Logout" onClick={handleLogout} style={{ background: 'transparent', border: 'none' }}>
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className={`main-wrapper ${isDrawerOpen ? 'drawer-open' : ''}`}>
        
        {/* Header */}
        <header className="app-header">
          <div className="header-title-section">
            <h1 style={{ margin: 0, textTransform: 'capitalize' }}>
              {currentPage === 'dashboard' ? 'Overview' : currentPage.replace('-', ' ')}
            </h1>
          </div>

          <div className="header-actions">
            {/* Team Chat Trigger */}
            <button 
              className={`btn-icon ${isDrawerOpen && drawerActiveTab === 'chat' ? 'active' : ''}`}
              title="Team Communication"
              onClick={() => {
                if (isDrawerOpen && drawerActiveTab === 'chat') {
                  setIsDrawerOpen(false);
                } else {
                  setDrawerActiveTab('chat');
                  setIsDrawerOpen(true);
                }
              }}
            >
              <MessageSquare size={18} />
            </button>

            {/* Notification Trigger */}
            <button 
              className={`btn-icon noti-trigger ${isDrawerOpen && drawerActiveTab === 'alerts' ? 'active' : ''}`}
              title="Live Notifications"
              onClick={() => {
                if (isDrawerOpen && drawerActiveTab === 'alerts') {
                  setIsDrawerOpen(false);
                } else {
                  setDrawerActiveTab('alerts');
                  setIsDrawerOpen(true);
                }
              }}
            >
              <Bell size={18} />
              {unreadNotiCount > 0 && <div className="noti-badge"></div>}
            </button>
          </div>
        </header>

        {/* Content view rendered dynamically */}
        <main style={{ flex: 1 }}>
          {currentPage === 'dashboard' && (
            <Dashboard 
              projects={projects} 
              invoices={invoices} 
              tickets={tickets} 
              meetings={meetings} 
              notifications={notifications}
              setCurrentPage={setCurrentPage}
            />
          )}

          {currentPage === 'projects' && (
            <Projects 
              projects={projects} 
              updateProjectProgress={updateProjectProgress} 
            />
          )}

          {currentPage === 'files' && (
            <Files 
              files={files} 
              uploadFile={uploadFile} 
              deleteFile={deleteFile} 
            />
          )}

          {currentPage === 'invoices' && (
            <Invoices 
              invoices={invoices} 
            />
          )}

          {currentPage === 'support' && (
            <Support 
              tickets={tickets} 
              addTicket={addTicket} 
              addMessageToTicket={addMessageToTicket} 
            />
          )}

          {currentPage === 'meetings' && (
            <Meetings 
              meetings={meetings} 
              addMeeting={addMeeting} 
            />
          )}

          {currentPage === 'profile' && (
            <Profile 
              profile={profile} 
              updateProfile={setProfile} 
            />
          )}
        </main>
      </div>

      {/* Side panel drawer for Communication & Notifications */}
      <aside className={`right-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3 style={{ fontSize: '1rem' }}>
            {drawerActiveTab === 'chat' ? 'Internal Workspace Chat' : 'Live Notifications'}
          </h3>
          <button className="btn-icon" onClick={() => setIsDrawerOpen(false)} style={{ width: '30px', height: '30px' }}>
            <X size={15} />
          </button>
        </div>

        <div className="drawer-tabs">
          <button 
            className={`drawer-tab ${drawerActiveTab === 'chat' ? 'active' : ''}`}
            onClick={() => setDrawerActiveTab('chat')}
          >
            Team Chat
          </button>
          <button 
            className={`drawer-tab ${drawerActiveTab === 'alerts' ? 'active' : ''}`}
            onClick={() => setDrawerActiveTab('alerts')}
          >
            Notifications ({unreadNotiCount})
          </button>
        </div>

        <div className="drawer-content">
          {drawerActiveTab === 'chat' ? (
            <div className="chat-drawer-container">
              <div className="chat-messages">
                {chatMessages.map(msg => (
                  <div key={msg.id} className={`chat-bubble ${msg.sender === 'Jonathan Taylor' ? 'sent' : 'received'}`}>
                    <div className="chat-sender" style={{ color: msg.sender === 'Jonathan Taylor' ? '#ffd8be' : 'var(--primary)' }}>
                      {msg.sender}
                    </div>
                    <div style={{ fontSize: '0.8rem', wordBreak: 'break-word' }}>{msg.text}</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '4px', textTransform: 'uppercase' }}>
                      {msg.project.length > 20 ? `${msg.project.substring(0, 20)}...` : msg.project}
                    </div>
                    <div className="chat-time">{msg.timestamp}</div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendDrawerChat} className="chat-input-area">
                <input
                  type="text"
                  className="form-input"
                  style={{ height: '38px', fontSize: '0.82rem' }}
                  placeholder="Type workspace message..."
                  value={typedDrawerChat}
                  onChange={(e) => setTypedDrawerChat(e.target.value)}
                />
                <button type="submit" className="btn-icon" style={{ height: '38px', width: '38px' }}>
                  <Send size={14} />
                </button>
              </form>
            </div>
          ) : (
            <div className="noti-list">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Workspace alert history</span>
                {unreadNotiCount > 0 && (
                  <button 
                    onClick={markAllNotificationsRead}
                    style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Mark all read
                  </button>
                )}
              </div>
              {notifications.map(n => (
                <div key={n.id} className={`noti-item ${!n.read ? 'unread' : ''}`}>
                  <div className="noti-header-row">
                    <span style={{ fontWeight: 700, textTransform: 'capitalize', color: 'var(--primary)', fontSize: '0.75rem' }}>
                      {n.type}
                    </span>
                    <span className="noti-time">{n.time}</span>
                  </div>
                  <div>{n.text}</div>
                </div>
              ))}
              {notifications.length === 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', textAlign: 'center', padding: '20px' }}>
                  No updates found.
                </p>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
