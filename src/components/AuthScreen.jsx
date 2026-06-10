import React, { useState } from 'react';
import { Compass, Mail, Lock, User, Calendar, Clock, MapPin, Sparkles, LogIn, UserPlus, AlertCircle } from 'lucide-react';
import { CITIES, RASHIS } from '../utils/astrologyEngine';

export default function AuthScreen({ onAuthSuccess }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fields state
  const [fields, setFields] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    date: '1995-06-15',
    time: '08:30',
    place: 'New Delhi, India',
    rashiInput: 'Mithuna (Gemini)'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Load existing users
    const users = JSON.parse(localStorage.getItem('ASTRO_USERS') || '[]');

    if (authMode === 'login') {
      // Guest login shortcut
      if (fields.email === 'guest@jyothish.com' && fields.password === 'guest123') {
        const guestUser = {
          name: 'Prashanth Guest',
          email: 'guest@jyothish.com',
          date: '1995-06-15',
          time: '08:30',
          place: 'New Delhi, India',
          rashiInput: 'Mithuna (Gemini)'
        };
        onAuthSuccess(guestUser);
        return;
      }

      // Check users database
      const foundUser = users.find(u => u.email.toLowerCase() === fields.email.toLowerCase() && u.password === fields.password);
      if (foundUser) {
        // Exclude password from active user session
        const { password, ...sessionUser } = foundUser;
        onAuthSuccess(sessionUser);
      } else {
        setError('Invalid email or password. You can use guest@jyothish.com / guest123 to log in immediately.');
      }
    } else {
      // Register validation
      if (!fields.name.trim()) return setError('Please enter your name.');
      if (!fields.email.trim()) return setError('Please enter your email.');
      if (fields.password.length < 6) return setError('Password must be at least 6 characters.');
      if (fields.password !== fields.confirmPassword) return setError('Passwords do not match.');

      // Check duplicates
      const exists = users.some(u => u.email.toLowerCase() === fields.email.toLowerCase()) || fields.email.toLowerCase() === 'guest@jyothish.com';
      if (exists) return setError('An account with this email already exists.');

      // Create new user
      const newUser = {
        name: fields.name,
        email: fields.email,
        password: fields.password,
        date: fields.date,
        time: fields.time,
        place: fields.place,
        rashiInput: fields.rashiInput
      };

      users.push(newUser);
      localStorage.setItem('ASTRO_USERS', JSON.stringify(users));
      
      setSuccess('Registration successful! Logging you in...');
      setTimeout(() => {
        const { password, ...sessionUser } = newUser;
        onAuthSuccess(sessionUser);
      }, 1000);
    }
  };

  return (
    <div className="loader-overlay" style={{ background: 'radial-gradient(circle at center, #170d37 0%, #030406 100%)' }}>
      <div className="stars-bg"></div>
      
      <div className="glass-panel" style={{ width: '460px', maxWidth: '90%', padding: '35px 30px', border: '1px solid var(--gold-aurum)', boxShadow: '0 0 30px rgba(223, 183, 108, 0.15)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '25px' }}>
          <Compass size={40} className="logo-icon" style={{ marginBottom: '10px' }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold-aurum)', fontSize: '22px', margin: 0, letterSpacing: '2px' }}>
            JYOTHIRMAY JYOTHISH
          </h2>
          <p style={{ fontSize: '11px', color: '#a3a7c0', textTransform: 'uppercase', letterSpacing: '3px', marginTop: '4px' }}>
            Vedic Gateway
          </p>
        </div>

        {/* Mode Selector */}
        <div style={{ display: 'flex', background: 'rgba(5, 6, 9, 0.5)', padding: '4px', borderRadius: '25px', border: '1px solid var(--glass-border)', marginBottom: '25px' }}>
          <button 
            type="button"
            className="nav-tab" 
            style={{ flex: 1, justifyContent: 'center', borderRadius: '20px', background: authMode === 'login' ? 'var(--gold-aurum)' : 'transparent', color: authMode === 'login' ? 'var(--space-black)' : '#a3a7c0', fontWeight: authMode === 'login' ? 'bold' : 'normal' }}
            onClick={() => { setAuthMode('login'); setError(''); }}
          >
            <LogIn size={15} /> Login
          </button>
          <button 
            type="button"
            className="nav-tab" 
            style={{ flex: 1, justifyContent: 'center', borderRadius: '20px', background: authMode === 'register' ? 'var(--gold-aurum)' : 'transparent', color: authMode === 'register' ? 'var(--space-black)' : '#a3a7c0', fontWeight: authMode === 'register' ? 'bold' : 'normal' }}
            onClick={() => { setAuthMode('register'); setError(''); }}
          >
            <UserPlus size={15} /> Register
          </button>
        </div>

        {/* Error / Success Alerts */}
        {error && (
          <div style={{ display: 'flex', gap: '8px', background: 'rgba(235, 87, 87, 0.15)', padding: '10px 14px', borderRadius: '8px', border: '1px solid #eb5757', color: '#eb5757', fontSize: '12.5px', marginBottom: '20px', textAlign: 'left', lineHeight: '1.4' }}>
            <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{ display: 'flex', gap: '8px', background: 'rgba(43, 138, 62, 0.15)', padding: '10px 14px', borderRadius: '8px', border: '1px solid #2b8a3e', color: '#2b8a3e', fontSize: '13px', marginBottom: '20px', textAlign: 'left' }}>
            <Sparkles size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {authMode === 'register' && (
            <div className="form-group">
              <label><User size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Full Name</label>
              <input 
                type="text" 
                name="name" 
                className="input-field" 
                value={fields.name} 
                onChange={handleChange} 
                placeholder="Enter your name"
                required 
              />
            </div>
          )}

          <div className="form-group">
            <label><Mail size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Email Address</label>
            <input 
              type="email" 
              name="email" 
              className="input-field" 
              value={fields.email} 
              onChange={handleChange} 
              placeholder="e.g. astro@seeker.com"
              required 
            />
          </div>

          <div className="form-group">
            <label><Lock size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Password</label>
            <input 
              type="password" 
              name="password" 
              className="input-field" 
              value={fields.password} 
              onChange={handleChange} 
              placeholder="Min 6 characters"
              required 
            />
          </div>

          {authMode === 'register' && (
            <>
              <div className="form-group">
                <label><Lock size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Confirm Password</label>
                <input 
                  type="password" 
                  name="confirmPassword" 
                  className="input-field" 
                  value={fields.confirmPassword} 
                  onChange={handleChange} 
                  placeholder="Re-enter password"
                  required 
                />
              </div>

              <div style={{ borderTop: '1px dashed var(--glass-border)', padding: '15px 0 0 0', marginTop: '5px' }}>
                <span style={{ fontSize: '11px', color: 'var(--gold-aurum)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>
                  Astro Birth Details (For instant charts)
                </span>
              </div>

              <div className="input-row" style={{ marginTop: '10px' }}>
                <div className="form-group">
                  <label><Calendar size={11} style={{ marginRight: '3px' }} /> Date of Birth</label>
                  <input 
                    type="date" 
                    name="date" 
                    className="input-field" 
                    value={fields.date} 
                    onChange={handleChange} 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label><Clock size={11} style={{ marginRight: '3px' }} /> Time of Birth</label>
                  <input 
                    type="time" 
                    name="time" 
                    className="input-field" 
                    value={fields.time} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label><MapPin size={11} style={{ marginRight: '3px' }} /> Birth Place</label>
                <select 
                  name="place" 
                  className="input-field" 
                  value={fields.place} 
                  onChange={handleChange}
                >
                  {CITIES.map((c, i) => (
                    <option key={i} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Moon Rashi</label>
                <select 
                  name="rashiInput" 
                  className="input-field" 
                  value={fields.rashiInput} 
                  onChange={handleChange}
                >
                  {RASHIS.map((r, i) => (
                    <option key={i} value={r.name}>{r.name}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          <button type="submit" className="cosmic-btn" style={{ width: '100%', marginTop: '15px' }}>
            {authMode === 'login' ? <><LogIn size={16} /> Enter Gateway</> : <><Sparkles size={16} /> Initiate Soul Profile</>}
          </button>
        </form>

        {authMode === 'login' && (
          <div style={{ marginTop: '20px', fontSize: '11px', color: '#a3a7c0', background: 'rgba(5, 6, 9, 0.4)', padding: '10px', borderRadius: '6px', border: '1px dashed var(--glass-border)' }}>
            <strong>Demo login credentials:</strong><br />
            Email: <code>guest@jyothish.com</code> | Password: <code>guest123</code>
          </div>
        )}
      </div>
    </div>
  );
}
