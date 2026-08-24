import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, LogOut, User, Lock, Heart, Star, PartyPopper } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'rgba(37, 33, 59, 0.95)',
      borderBottom: '3.5px solid #0f0d1b',
      boxShadow: '0 4px 0px #0f0d1b',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '14px 24px'
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Cartoon Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #ff6b9b 0%, #a78bfa 100%)',
            padding: '10px 14px',
            borderRadius: '20px',
            border: '3px solid #0f0d1b',
            boxShadow: '3px 3px 0px #0f0d1b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'wiggle 3s ease infinite alternate'
          }}>
            <span style={{ fontSize: '1.4rem' }}>🦄</span>
          </div>
          <div>
            <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-heading)' }}>
              Auth<span style={{ color: '#ff6b9b' }}>Vault</span> ✨
            </span>
            <span className="cartoon-badge badge-pop-yellow" style={{ marginLeft: '10px', fontSize: '0.75rem' }}>
              <Lock size={12} /> JWT Magic
            </span>
          </div>
        </Link>

        {/* User / Nav controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {isAuthenticated ? (
            <>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: '#181528',
                padding: '6px 16px',
                borderRadius: '20px',
                border: '2.5px solid #0f0d1b',
                boxShadow: '2px 2px 0px #0f0d1b'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #facc15 0%, #fb923c 100%)',
                  border: '2px solid #0f0d1b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0f0d1b',
                  fontWeight: '800',
                  fontSize: '1rem',
                  animation: 'floatSticker 2s ease infinite alternate'
                }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : '👾'}
                </div>
                <span style={{ fontSize: '1rem', fontWeight: '700', color: '#facc15', fontFamily: 'var(--font-heading)' }}>
                  Hi, {user?.name || 'Friend'}! 🎉
                </span>
              </div>

              <button onClick={handleLogout} className="btn-cartoon-danger">
                <LogOut size={16} /> Bye-Bye!
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration: 'none' }}>
                <button className="btn-cartoon-secondary">
                  <Star size={16} color="#facc15" /> Sign In
                </button>
              </Link>
              <Link to="/register" style={{ textDecoration: 'none' }}>
                <button className="btn-cartoon-primary">
                  <PartyPopper size={18} /> Join Party!
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
