import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Key, ShieldCheck, CheckCircle2, Lock, Cpu, Database, RefreshCw, Sparkles, PartyPopper, Heart, Star, Zap } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const [profileData, setProfileData] = useState(user);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [apiMessage, setApiMessage] = useState('');

  const fetchProtectedProfile = async () => {
    setIsRefreshing(true);
    setApiMessage('');
    try {
      const res = await axios.get('/api/profile');
      setProfileData(res.data.user);
      setApiMessage(res.data.message);
    } catch (err) {
      console.error('Error fetching protected profile:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProtectedProfile();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'Just now! ✨';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '40px 20px',
      position: 'relative'
    }}>
      {/* Top Welcome Banner */}
      <div className="cartoon-card" style={{
        padding: '36px',
        marginBottom: '32px',
        background: 'linear-gradient(135deg, #25213b 0%, #312752 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating Top Emoji Banner */}
        <div style={{
          position: 'absolute',
          top: '15px',
          right: '20px',
          fontSize: '2.5rem',
          animation: 'floatSticker 3s ease infinite alternate'
        }}>
          🥳🎈
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <span className="cartoon-badge badge-pop-mint">
            <CheckCircle2 size={14} /> Authenticated!
          </span>
          <span className="cartoon-badge badge-pop-pink">
            <Sparkles size={14} /> Task 4 Ready
          </span>
          <span className="cartoon-badge badge-pop-yellow">
            <Star size={14} /> VIP Access
          </span>
        </div>

        <h1 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '8px', color: '#fff' }}>
          Yay! Welcome, <span style={{ color: '#ff6b9b' }}>{profileData?.name || user?.name || 'Friend'}</span>! 💖
        </h1>
        <p style={{ color: '#c4b5fd', fontSize: '1.05rem', fontWeight: '600', marginBottom: '24px' }}>
          You have unlocked the protected dashboard using your secret JWT token! 🗝️✨
        </p>

        <button
          onClick={fetchProtectedProfile}
          className="btn-cartoon-secondary"
          disabled={isRefreshing}
          style={{ gap: '10px', fontSize: '1rem', padding: '12px 24px' }}
        >
          <RefreshCw size={18} style={{ animation: isRefreshing ? 'spin 0.8s linear infinite' : 'none' }} />
          {isRefreshing ? 'Pinging Secret Route...' : 'Test Protected API Route 🚀'}
        </button>

        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>

      {apiMessage && (
        <div style={{
          background: '#34d399',
          color: '#0f0d1b',
          border: '3px solid #0f0d1b',
          borderRadius: '18px',
          padding: '14px 20px',
          marginBottom: '28px',
          fontWeight: '800',
          fontSize: '1rem',
          boxShadow: '4px 4px 0px #0f0d1b',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}>
          <PartyPopper size={24} />
          <span>API Response: {apiMessage} 🎉</span>
        </div>
      )}

      {/* Grid Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        {/* Card 1: User Details */}
        <div className="cartoon-card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '18px',
              background: '#ff6b9b',
              border: '3px solid #0f0d1b',
              boxShadow: '3px 3px 0px #0f0d1b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'floatSticker 2.5s ease infinite alternate'
            }}>
              <User size={26} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff' }}>Profile Details 👤</h3>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', color: '#c4b5fd' }}>MongoDB Database Record</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#ff6b9b', textTransform: 'uppercase' }}>Full Name</span>
              <p style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff', marginTop: '2px' }}>{profileData?.name || 'N/A'}</p>
            </div>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#38bdf8', textTransform: 'uppercase' }}>Email Address</span>
              <p style={{ fontSize: '1rem', fontWeight: '700', color: '#fff', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={16} color="#38bdf8" /> {profileData?.email || 'N/A'}
              </p>
            </div>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#facc15', textTransform: 'uppercase' }}>Database ID</span>
              <p style={{ fontSize: '0.9rem', fontFamily: 'monospace', fontWeight: '700', color: '#facc15', marginTop: '2px', wordBreak: 'break-all' }}>
                {profileData?._id || profileData?.id || 'N/A'}
              </p>
            </div>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#34d399', textTransform: 'uppercase' }}>Joined On</span>
              <p style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={16} color="#34d399" /> {formatDate(profileData?.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Security & JWT Session */}
        <div className="cartoon-card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '18px',
              background: '#facc15',
              border: '3px solid #0f0d1b',
              boxShadow: '3px 3px 0px #0f0d1b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'floatSticker 3s ease infinite alternate'
            }}>
              <Key size={26} color="#0f0d1b" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff' }}>JWT Session 🔑</h3>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', color: '#c4b5fd' }}>Active Bearer Token</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#a78bfa', textTransform: 'uppercase' }}>Token Format</span>
              <p style={{ fontSize: '1rem', fontWeight: '800', color: '#fff', marginTop: '2px' }}>
                Bearer JWT Token (7-Day Expiry)
              </p>
            </div>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#38bdf8', textTransform: 'uppercase' }}>Storage Engine</span>
              <p style={{ fontSize: '0.95rem', fontWeight: '700', color: '#38bdf8', marginTop: '2px' }}>
                window.localStorage.getItem('token')
              </p>
            </div>
            <div style={{ background: '#181528', padding: '12px 16px', borderRadius: '16px', border: '2px solid #0f0d1b' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#34d399', textTransform: 'uppercase' }}>Token Payload Signature</span>
              <div style={{
                marginTop: '6px',
                background: '#0f0d1b',
                padding: '10px 12px',
                borderRadius: '12px',
                border: '2px solid #34d399',
                fontSize: '0.75rem',
                fontFamily: 'monospace',
                fontWeight: '700',
                color: '#34d399',
                wordBreak: 'break-all',
                maxHeight: '80px',
                overflowY: 'auto'
              }}>
                {token || 'No active token'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cartoon Tech Stack Banner */}
      <div className="cartoon-card" style={{ padding: '28px', textAlign: 'center', background: '#25213b' }}>
        <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#facc15', marginBottom: '18px', fontFamily: 'var(--font-heading)' }}>
          🚀 MERN STACK AUTHENTICATION FULLY VERIFIED 🚀
        </h4>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span className="cartoon-badge badge-pop-pink" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
            <Database size={16} /> MongoDB Atlas
          </span>
          <span className="cartoon-badge badge-pop-yellow" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
            <Cpu size={16} /> Express API
          </span>
          <span className="cartoon-badge badge-pop-cyan" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
            <Zap size={16} /> React + Vite
          </span>
          <span className="cartoon-badge badge-pop-purple" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
            <Lock size={16} /> Bcrypt + JWT
          </span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
