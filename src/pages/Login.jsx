import React, { useState } from 'react';
import { Flame, Mail, Lock, ArrowRight, AlertTriangle } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('client@acme.com');
  const [password, setPassword] = useState('phoenix2026');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      if (email === 'client@acme.com' && password === 'phoenix2026') {
        onLogin({
          email,
          name: 'Jonathan Taylor',
          company: 'Acme Enterprises Inc.',
          role: 'Client Administrator'
        });
      } else {
        setError('Invalid email or password. Please use the credentials provided below.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="login-wrapper">
      <div className="login-glow"></div>
      
      <div className="login-card glass-panel animate-fade-in">
        <div className="login-logo">
          <div className="login-logo-icon">
            <Flame size={24} fill="#fff" />
          </div>
          <span className="login-logo-text text-gradient">PHOENIX</span>
        </div>
        
        <h2 style={{ marginBottom: '8px', fontSize: '1.4rem' }}>Welcome to Portal Core</h2>
        <p className="login-subtitle">Secure client gateway for PhoenixAI Studio clients.</p>
        
        {error && (
          <div className="login-error flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: 'var(--text-muted)' 
                }} 
              />
              <input
                id="email"
                type="email"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="email@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: 'var(--text-muted)' 
                }} 
              />
              <input
                id="password"
                type="password"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', height: '45px' }}
            disabled={isLoading}
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
            {!isLoading && <ArrowRight size={18} />}
          </button>
        </form>
        
        <div className="login-demo-info">
          <p style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Demo Account Credentials</p>
          <div style={{ marginTop: '6px', fontSize: '0.78rem' }}>
            <div>Email: <code style={{ color: 'var(--primary)' }}>client@acme.com</code></div>
            <div>Password: <code style={{ color: 'var(--primary)' }}>phoenix2026</code></div>
          </div>
        </div>
      </div>
    </div>
  );
}
