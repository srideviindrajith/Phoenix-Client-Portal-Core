import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Video,
  Clock,
  ChevronLeft,
  ChevronRight,
  Plus,
  Mic,
  MicOff,
  VideoOff,
  Tv,
  PhoneOff,
  AlertCircle,
  X,
  UserCheck
} from 'lucide-react';

export default function Meetings({ meetings, addMeeting }) {
  // Calendar state
  const [currentMonth, setCurrentMonth] = useState('July 2026');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('2026-07-10');
  const [newTime, setNewTime] = useState('11:00 AM');
  const [newDuration, setNewDuration] = useState('30 mins');
  const [newHost, setNewHost] = useState('Dr. Sarah Chen');
  const [newType, setNewType] = useState('Sprint Review');
  const [newReminder, setNewReminder] = useState('');

  // Call simulator state
  const [activeCall, setActiveCall] = useState(null);
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  const [screenShareActive, setScreenShareActive] = useState(false);

  // Generate calendar days for July 2026
  // July 1st, 2026 is a Wednesday. Total 31 days.
  // We can pad with empty spots at start (3 spots for Sun, Mon, Tue)
  const daysInJuly = 31;
  const paddingDays = 3; // Wednesday start

  const calendarDays = [];
  // Pad previous month days
  for (let i = 0; i < paddingDays; i++) {
    calendarDays.push({ dayNumber: null, events: [] });
  }
  // July days
  for (let d = 1; d <= daysInJuly; d++) {
    const dayStr = `2026-07-${d.toString().padStart(2, '0')}`;
    const dayEvents = meetings.filter(meet => meet.date === dayStr);
    calendarDays.push({
      dayNumber: d,
      dateString: dayStr,
      events: dayEvents,
      isToday: d === 4 // Set today as July 4th based on metadata time
    });
  }

  const handleCreateMeeting = (e) => {
    e.preventDefault();
    if (!newTitle) return;

    addMeeting({
      id: `meet-${Date.now()}`,
      title: newTitle,
      date: newDate,
      time: newTime,
      duration: newDuration,
      host: newHost,
      type: newType,
      reminder: newReminder || "No preparation note attached."
    });

    setIsModalOpen(false);
    // Clear inputs
    setNewTitle('');
    setNewReminder('');
  };

  const startMeetingSimulation = (meet) => {
    setActiveCall(meet);
    setMicActive(true);
    setVideoActive(true);
    setScreenShareActive(false);
  };

  const endMeetingSimulation = () => {
    setActiveCall(null);
  };

  return (
    <div className="page-container animate-fade-in">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '28px'
        }}
      >
        <div style={{ textItems: 'left', textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '6px' }}>Meetings & Workspace Sessions</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Coordinate live review calls, run audio/video rooms, and browse calendars.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Schedule Session
        </button>
      </div>

      <div className="meetings-grid">
        {/* Left Side: Calendar Grid & Preparation Reminders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel calendar-card">
            <div className="calendar-header">
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarIcon size={18} style={{ color: 'var(--primary)' }} />
                {currentMonth}
              </h3>
              <div className="calendar-nav-buttons">
                <button className="btn-icon" style={{ width: '32px', height: '32px' }}><ChevronLeft size={16} /></button>
                <button className="btn-icon" style={{ width: '32px', height: '32px' }}><ChevronRight size={16} /></button>
              </div>
            </div>

            <div className="calendar-grid">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="calendar-weekday">{day}</div>
              ))}

              {calendarDays.map((day, idx) => (
                <div
                  key={idx}
                  className={`calendar-day ${day.isToday ? 'today' : ''}`}
                  style={{ visibility: day.dayNumber ? 'visible' : 'hidden' }}
                >
                  <span className="calendar-day-number">{day.dayNumber}</span>
                  <div className="calendar-day-events">
                    {day.events.map(ev => (
                      <div
                        key={ev.id}
                        className="calendar-event-pill"
                        title={ev.title}
                        onClick={() => startMeetingSimulation(ev)}
                      >
                        {ev.time.split(' ')[0]} {ev.title}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick prep alerts (moved here from right sidebar) */}
          <div className="meeting-alert-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={16} style={{ color: 'var(--primary)' }} />
              <span className="meeting-alert-title">Preparation Reminders</span>
            </div>
            <ul style={{ paddingLeft: '16px', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '140%', textAlign: 'left' }}>
              {meetings.map(meet => (
                <li key={meet.id} style={{ marginBottom: '6px' }}>
                  <strong>{meet.title}</strong>: {meet.reminder}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Upcomings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Upcoming Reminders */}
          <div className="glass-panel scheduler-card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '0.95rem', marginBottom: '14px', color: 'var(--text-secondary)' }}>Upcoming Events</h3>

            <div className="meeting-list-panel">
              {meetings.map(meet => (
                <div key={meet.id} className="meeting-card">
                  <div className="meeting-card-header">
                    <span className="badge badge-info" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>{meet.type}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={10} /> {meet.duration}
                    </span>
                  </div>
                  <h4 className="meeting-card-title">{meet.title}</h4>
                  <div className="meeting-card-meta">
                    Date: {meet.date} at {meet.time} <br />
                    Host: {meet.host}
                  </div>

                  {/* Join Button */}
                  <button
                    className="btn-meeting-join"
                    onClick={() => startMeetingSimulation(meet)}
                  >
                    <Video size={13} /> Join Meeting Room
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Meeting Modal */}
      {isModalOpen && (
        <div className="ticket-modal">
          <div className="ticket-modal-overlay" onClick={() => setIsModalOpen(false)}></div>
          <div className="ticket-modal-content glass-panel">
            <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Schedule Workspace Sync</h3>
              <button className="btn-icon" onClick={() => setIsModalOpen(false)} style={{ width: '32px', height: '32px' }}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateMeeting}>
              <div className="form-group">
                <label htmlFor="meeting-title">Meeting Title</label>
                <input
                  id="meeting-title"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Sprint 2 Integration Sign-off"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label htmlFor="meeting-date">Date</label>
                  <input
                    id="meeting-date"
                    type="date"
                    className="form-input"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="meeting-time">Start Time</label>
                  <input
                    id="meeting-time"
                    type="text"
                    className="form-input"
                    placeholder="e.g. 10:30 AM"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label htmlFor="meeting-duration">Duration</label>
                  <select
                    id="meeting-duration"
                    className="form-select"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                  >
                    <option value="15 mins">15 minutes</option>
                    <option value="30 mins">30 minutes</option>
                    <option value="45 mins">45 minutes</option>
                    <option value="60 mins">60 minutes</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="meeting-type">Session Type</label>
                  <select
                    id="meeting-type"
                    className="form-select"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                  >
                    <option value="Sprint Review">Sprint Review</option>
                    <option value="Strategy Session">Strategy Session</option>
                    <option value="Technical Integration">Technical Integration</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="meeting-host">Lead Host</label>
                <select
                  id="meeting-host"
                  className="form-select"
                  value={newHost}
                  onChange={(e) => setNewHost(e.target.value)}
                >
                  <option value="Dr. Sarah Chen">Dr. Sarah Chen (Lead AI Scientist)</option>
                  <option value="Elena Rostova">Elena Rostova (Lead UX Designer)</option>
                  <option value="Liam Sterling">Liam Sterling (Ops & System Eng)</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label htmlFor="meeting-reminder">Preparation Note (Reminder)</label>
                <input
                  id="meeting-reminder"
                  type="text"
                  className="form-input"
                  placeholder="Items to review or checklist references..."
                  value={newReminder}
                  onChange={(e) => setNewReminder(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Book Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Immersive Video Call Room Simulator */}
      {activeCall && (
        <div className="video-call-overlay">
          <div className="video-call-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}>
              <span className="logo-icon" style={{ width: '24px', height: '24px', fontSize: '0.7rem' }}>PX</span>
              <div>
                <h3 style={{ fontSize: '0.95rem' }}>{activeCall.title}</h3>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  Immersive Workspace Room • Active Host: {activeCall.host}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="badge badge-success" style={{ animation: 'pulseGlow 2s infinite' }}>
                Live Connection
              </span>
            </div>
          </div>

          <div className="video-call-grid">
            {/* Grid Box 1: Team Member Host */}
            <div className="video-frame">
              {videoActive ? (
                <div style={{ textAlign: 'center' }}>
                  <div className="video-avatar-large">
                    {activeCall.host.split(' ').slice(-1)[0][0]}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '12px' }}>
                    {activeCall.host} (Webcam streaming)
                  </div>
                </div>
              ) : (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Host camera muted</div>
              )}
              <div className="video-label-tag">{activeCall.host}</div>
            </div>

            {/* Grid Box 2: Client User (You) */}
            <div className="video-frame">
              {screenShareActive ? (
                <div style={{ textAlign: 'center', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(249,115,22,0.03)' }}>
                  <Tv size={48} style={{ color: 'var(--primary)', marginBottom: '12px' }} />
                  <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>You are sharing your screen</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Acme_Financial_Metrics_Q3.pdf</p>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div className="video-avatar-large" style={{ background: '#2563eb' }}>
                    JT
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '12px' }}>
                    {micActive ? 'Mic transmitting...' : 'You (Muted)'}
                  </div>
                </div>
              )}
              <div className="video-label-tag">Jonathan Taylor (You)</div>
            </div>
          </div>

          {/* Controller buttons */}
          <div className="video-call-controls">
            <button
              className="btn-call-action"
              title={micActive ? "Mute Microphone" : "Unmute Microphone"}
              onClick={() => setMicActive(!micActive)}
              style={{ color: micActive ? '#fff' : 'var(--danger)' }}
            >
              {micActive ? <Mic size={18} /> : <MicOff size={18} />}
            </button>
            <button
              className="btn-call-action"
              title={videoActive ? "Stop Camera" : "Start Camera"}
              onClick={() => setVideoActive(!videoActive)}
              style={{ color: videoActive ? '#fff' : 'var(--danger)' }}
            >
              {videoActive ? <Video size={18} /> : <VideoOff size={18} />}
            </button>
            <button
              className="btn-call-action"
              title="Share Screen"
              onClick={() => setScreenShareActive(!screenShareActive)}
              style={{ color: screenShareActive ? 'var(--primary)' : '#fff' }}
            >
              <Tv size={18} />
            </button>
            <button
              className="btn-call-action hangup"
              title="Leave Workspace Room"
              onClick={endMeetingSimulation}
            >
              <PhoneOff size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
