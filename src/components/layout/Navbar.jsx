import React from 'react';
import { Brain, Search, Github, BookOpen } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass-card" style={{
      position: 'fixed',
      top: '16px',
      left: '16px',
      right: '16px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      zIndex: 1000,
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'rgba(20, 20, 22, 0.8)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
        }}>
          <Brain color="white" size={20} />
        </div>
        <span style={{ 
          fontFamily: 'Outfit', 
          fontSize: '20px', 
          fontWeight: '700',
          background: 'linear-gradient(to right, #f8fafc, #cbd5e1)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          ML Simplified
        </span>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <BookOpen size={20} />
          <span style={{ fontSize: '14px', fontWeight: '500' }}>Curriculum</span>
        </div>
        <div style={{ 
          height: '20px', 
          width: '1px', 
          background: 'var(--border-glass)' 
        }} />
        <Github size={20} className="text-secondary" style={{ cursor: 'pointer' }} />
      </div>
    </nav>
  );
};

export default Navbar;
