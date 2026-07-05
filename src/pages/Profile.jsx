import React, { useState } from 'react';
import { 
  Building, 
  User, 
  Phone, 
  Mail, 
  Lock, 
  Bell, 
  Save, 
  CheckCircle 
} from 'lucide-react';

export default function Profile({ profile, updateProfile }) {
  const [companyName, setCompanyName] = useState(profile.companyName);
  const [industry, setIndustry] = useState(profile.industry);
  const [billingEmail, setBillingEmail] = useState(profile.billingEmail);
  const [contactPerson, setContactPerson] = useState(profile.contactPerson);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  
  // Notification checkboxes
  const [notiInvoices, setNotiInvoices] = useState(profile.notifications.invoices);
  const [notiMilestones, setNotiMilestones] = useState(profile.notifications.milestones);
  const [notiTickets, setNotiTickets] = useState(profile.notifications.tickets);
  const [notiChat, setNotiChat] = useState(profile.notifications.chat);
  const [notiMeetings, setNotiMeetings] = useState(profile.notifications.meetings);

  // Password state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState('');

  // UI feedback states
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      companyName,
      industry,
      billingEmail,
      contactPerson,
      phone,
      address,
      notifications: {
        invoices: notiInvoices,
        milestones: notiMilestones,
        tickets: notiTickets,
        chat: notiChat,
        meetings: notiMeetings
      }
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordStatus('All password fields are required.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus('New passwords do not match.');
      return;
    }

    setPasswordStatus('success');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordStatus(''), 4000);
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ textAlign: 'left', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '6px' }}>Profile & Settings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Configure company accounts, handle notification subscriptions, and manage access parameters.
        </p>
      </div>

      <div className="profile-grid">
        {/* Left Side: Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Company & Details form */}
          <form onSubmit={handleSaveProfile} className="glass-panel profile-card">
            <div className="profile-avatar-row">
              <div className="profile-avatar-large">A</div>
              <div className="profile-avatar-meta">
                <h3>{companyName}</h3>
                <p>Enterprise Client Space • ID: ACME-ENTER-94105</p>
              </div>
            </div>

            {saveSuccess && (
              <div 
                style={{ 
                  background: 'var(--success-glow)', 
                  color: 'var(--success)', 
                  border: '1px solid rgba(16,185,129,0.3)', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.88rem'
                }}
              >
                <CheckCircle size={16} /> settings and configurations saved successfully!
              </div>
            )}

            <div className="profile-details-grid">
              <div className="form-group">
                <label htmlFor="company-name">Company Legal Name</label>
                <div style={{ position: 'relative' }}>
                  <Building size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    id="company-name"
                    type="text" 
                    className="form-input" 
                    style={{ paddingLeft: '38px' }}
                    value={companyName} 
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="industry">Industry/Domain</label>
                <input 
                  id="industry"
                  type="text" 
                  className="form-input" 
                  value={industry} 
                  onChange={(e) => setIndustry(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-person">Lead Representative</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    id="contact-person"
                    type="text" 
                    className="form-input" 
                    style={{ paddingLeft: '38px' }}
                    value={contactPerson} 
                    onChange={(e) => setContactPerson(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="billing-email">Billing Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    id="billing-email"
                    type="email" 
                    className="form-input" 
                    style={{ paddingLeft: '38px' }}
                    value={billingEmail} 
                    onChange={(e) => setBillingEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Contact</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    id="phone"
                    type="text" 
                    className="form-input" 
                    style={{ paddingLeft: '38px' }}
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="address">Corporate Address</label>
                <input 
                  id="address"
                  type="text" 
                  className="form-input" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary">
                <Save size={16} /> Save Changes
              </button>
            </div>
          </form>

          {/* Password Reset simulated card */}
          <form onSubmit={handleUpdatePassword} className="glass-panel profile-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock size={16} style={{ color: 'var(--primary)' }} />
              Security Settings & Password
            </h3>

            {passwordStatus === 'success' && (
              <div 
                style={{ 
                  background: 'var(--success-glow)', 
                  color: 'var(--success)', 
                  border: '1px solid rgba(16,185,129,0.3)', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  marginBottom: '20px',
                  fontSize: '0.85rem'
                }}
              >
                Password credentials updated successfully!
              </div>
            )}
            
            {passwordStatus && passwordStatus !== 'success' && (
              <div 
                style={{ 
                  background: 'var(--danger-glow)', 
                  color: 'var(--danger)', 
                  border: '1px solid rgba(239,68,68,0.3)', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  marginBottom: '20px',
                  fontSize: '0.85rem'
                }}
              >
                {passwordStatus}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', maxWidth: '400px' }}>
              <div className="form-group">
                <label htmlFor="old-pass">Current Password</label>
                <input 
                  id="old-pass"
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="new-pass">New Password</label>
                <input 
                  id="new-pass"
                  type="password" 
                  className="form-input" 
                  placeholder="Minimum 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirm-pass">Confirm New Password</label>
                <input 
                  id="confirm-pass"
                  type="password" 
                  className="form-input" 
                  placeholder="Re-type new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-secondary">
                Update Password
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Toggle Preferences */}
        <div>
          <div className="glass-panel profile-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={16} style={{ color: 'var(--primary)' }} />
              Notifications
            </h3>
            
            <div className="noti-settings-list">
              <div className="noti-setting-item">
                <div className="noti-setting-info">
                  <h4>Billing & Invoices</h4>
                  <p>Receive alerts when statements are issued.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notiInvoices} 
                    onChange={(e) => setNotiInvoices(e.target.checked)}
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>

              <div className="noti-setting-item">
                <div className="noti-setting-info">
                  <h4>Project Milestones</h4>
                  <p>Get notified when task timelines advance.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notiMilestones} 
                    onChange={(e) => setNotiMilestones(e.target.checked)}
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>

              <div className="noti-setting-item">
                <div className="noti-setting-info">
                  <h4>Support Updates</h4>
                  <p>Track engineer responses to incident reports.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notiTickets} 
                    onChange={(e) => setNotiTickets(e.target.checked)}
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>

              <div className="noti-setting-item">
                <div className="noti-setting-info">
                  <h4>Team Chat & Notes</h4>
                  <p>Alert when internal developers post notes.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notiChat} 
                    onChange={(e) => setNotiChat(e.target.checked)}
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>

              <div className="noti-setting-item">
                <div className="noti-setting-info">
                  <h4>Meeting Reminders</h4>
                  <p>Receive countdown pings before review calls.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notiMeetings} 
                    onChange={(e) => setNotiMeetings(e.target.checked)}
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
