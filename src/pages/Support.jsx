import React, { useState, useEffect, useRef } from 'react';
import { 
  LifeBuoy, 
  Plus, 
  Send, 
  AlertCircle, 
  Bot, 
  User, 
  Clock, 
  Sparkles,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function Support({ tickets, addTicket, addMessageToTicket }) {
  const [selectedTicketId, setSelectedTicketId] = useState(tickets[0]?.id || '');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [newCategory, setNewCategory] = useState('Infrastructure');
  
  const [typedMessage, setTypedMessage] = useState('');
  const [isBotReplying, setIsBotReplying] = useState(false);
  const messagesEndRef = useRef(null);

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedTicket?.messages, isBotReplying]);

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    const newTicket = {
      id: `tkt-${Date.now()}`,
      title: newTitle,
      description: newDesc,
      priority: newPriority,
      status: 'Open',
      category: newCategory,
      createdDate: new Date().toISOString().split('T')[0],
      messages: [
        { 
          sender: 'client', 
          text: newDesc, 
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        },
        {
          sender: 'support',
          text: `Hello! Thank you for opening this ticket regarding ${newCategory}. Our engineering team has been notified. An AI agent is analyzing your details now. Please feel free to add details.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    addTicket(newTicket);
    setSelectedTicketId(newTicket.id);
    setIsModalOpen(false);
    
    // Clear inputs
    setNewTitle('');
    setNewDesc('');
    setNewPriority('Medium');
    setNewCategory('Infrastructure');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim() || !selectedTicketId) return;

    const userText = typedMessage;
    // Add user message
    addMessageToTicket(selectedTicketId, {
      sender: 'client',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setTypedMessage('');

    // Trigger simulated AI support responses
    setIsBotReplying(true);

    setTimeout(() => {
      let botResponse = "";
      const lower = userText.toLowerCase();

      if (selectedTicket.category === 'Infrastructure') {
        if (lower.includes('vpc') || lower.includes('peer') || lower.includes('route')) {
          botResponse = "I have scanned the Phoenix virtual routers. The peering handshake completed successfully, but your ingress policy is blocking port 8080. Please adjust your subnet route table rules to allow traffic from CIDR block 10.230.0.0/16.";
        } else {
          botResponse = "Our cloud ops system indicates healthy container clusters in the target zone. I have initiated a port connectivity diagnostics check on our servers and will upload the log metrics file shortly.";
        }
      } else if (selectedTicket.category === 'Frontend UI') {
        botResponse = "Ah, regarding the chart scaling issue: this seems to stem from a layout resize loop. Our UX engineer Elena is testing a rewrite utilizing standard CSS ResizeObserver events instead of polling `window.onresize`. We expect to deploy the fix to staging in under 2 hours.";
      } else if (selectedTicket.category === 'Access & Security') {
        botResponse = "Your staging keys are encrypted using AES-GCM 256-bit parameters. If you need key rotations, I can generate a new token set for you. Please let me know if you would like me to refresh the keys.";
      } else {
        botResponse = "Thank you for the message. I have forwarded these details to our system engineers. They are analyzing your current service containers and will chime in here shortly.";
      }

      addMessageToTicket(selectedTicketId, {
        sender: 'support',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      setIsBotReplying(false);
    }, 1500);
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '6px' }}>Support Tickets</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Open security cases, interact with our simulated AI engineer, and track service status.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> New Support Ticket
        </button>
      </div>

      <div className="support-layout">
        {/* Sidebar List */}
        <div className="glass-panel ticket-sidebar">
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Active Tickets
          </h3>
          
          <div className="ticket-list-wrapper">
            {tickets.map(t => (
              <div 
                key={t.id}
                className={`ticket-item-card ${selectedTicketId === t.id ? 'active' : ''}`}
                onClick={() => setSelectedTicketId(t.id)}
              >
                <div className="ticket-card-header">
                  <span style={{ color: 'var(--text-muted)' }}>{t.id}</span>
                  <span className={`badge ${
                    t.priority === 'High' ? 'badge-danger' : 
                    t.priority === 'Medium' ? 'badge-warning' : 'badge-info'
                  }`} style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                    {t.priority}
                  </span>
                </div>
                <h4 className="ticket-card-title">{t.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>{t.category}</span>
                  <span style={{ 
                    color: t.status === 'Resolved' ? 'var(--success)' : 
                           t.status === 'In Progress' ? 'var(--info)' : 'var(--warning)',
                    fontWeight: 600
                  }}>{t.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="glass-panel ticket-main-chat">
          {selectedTicket ? (
            <>
              <div className="ticket-chat-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 className="ticket-chat-title">{selectedTicket.title}</h3>
                    <p className="ticket-chat-desc">
                      Category: <strong>{selectedTicket.category}</strong> • Priority: <strong>{selectedTicket.priority}</strong> • Created: {selectedTicket.createdDate}
                    </p>
                  </div>
                  <span className={`badge ${
                    selectedTicket.status === 'Resolved' ? 'badge-success' : 
                    selectedTicket.status === 'In Progress' ? 'badge-info' : 'badge-warning'
                  }`}>
                    {selectedTicket.status}
                  </span>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="ticket-chat-messages">
                {selectedTicket.messages.map((msg, index) => (
                  <div 
                    key={index}
                    className={`chat-bubble ${msg.sender === 'client' ? 'sent' : 'received'}`}
                  >
                    <div className="chat-sender" style={{ color: msg.sender === 'client' ? '#ffe8d6' : 'var(--primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {msg.sender === 'client' ? <User size={12} /> : <Bot size={12} />}
                      {msg.sender === 'client' ? 'Jonathan Taylor' : 'Phoenix Support Bot'}
                    </div>
                    <div>{msg.text}</div>
                    <div className="chat-time">{msg.timestamp}</div>
                  </div>
                ))}
                
                {isBotReplying && (
                  <div className="chat-bubble received" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px' }}>
                    <Bot size={14} className="text-gradient" />
                    <span style={{ fontStyle: 'italic', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AI Engineer is analyzing...</span>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="ticket-chat-input">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Type details about this incident to chat with Phoenix AI..."
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  disabled={selectedTicket.status === 'Resolved'}
                />
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={!typedMessage.trim() || selectedTicket.status === 'Resolved'}
                >
                  <Send size={16} /> Send
                </button>
              </form>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', padding: '40px' }}>
              <HelpCircle size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
              <h3>No Ticket Selected</h3>
              <p style={{ fontSize: '0.88rem' }}>Create a support ticket to trigger AI troubleshooting simulation.</p>
            </div>
          )}
        </div>
      </div>

      {/* New Ticket Modal */}
      {isModalOpen && (
        <div className="ticket-modal">
          <div className="ticket-modal-overlay" onClick={() => setIsModalOpen(false)}></div>
          <div className="ticket-modal-content glass-panel">
            <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Open Support Incident</h3>
              <button className="btn-icon" onClick={() => setIsModalOpen(false)} style={{ width: '32px', height: '32px' }}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateTicket}>
              <div className="form-group">
                <label htmlFor="ticket-title">Incident Title</label>
                <input 
                  id="ticket-title"
                  type="text" 
                  className="form-input" 
                  placeholder="Summarize the query (e.g. API latency spikes)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label htmlFor="ticket-priority">Priority</label>
                  <select 
                    id="ticket-priority"
                    className="form-select" 
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                  >
                    <option value="Low">Low (General Inquiry)</option>
                    <option value="Medium">Medium (Bug Report)</option>
                    <option value="High">High (Production Outage)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="ticket-category">Category</label>
                  <select 
                    id="ticket-category"
                    className="form-select" 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                  >
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Frontend UI">Frontend UI</option>
                    <option value="Access & Security">Access & Security</option>
                    <option value="General Info">General Info</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label htmlFor="ticket-description">Detailed Description</label>
                <textarea 
                  id="ticket-description"
                  className="form-textarea" 
                  placeholder="Provide logs, API endpoints, or reproduction steps..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Submit Incident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
