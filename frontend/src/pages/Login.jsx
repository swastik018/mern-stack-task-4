import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Mail, Lock, Eye, EyeOff, AlertCircle, Rocket, Sparkles, KeyRound } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const { login, setError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setError('');

    if (!email || !password) {
      setFormError('Please type in both your email & password! 🗝️');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setFormError(result.message);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 90px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      position: 'relative'
    }}>
      <div className="cartoon-card" style={{
        width: '100%',
        maxWidth: '460px',
        padding: '44px 36px',
        position: 'relative'
      }}>
        {/* Floating Top Sticker */}
        <div style={{
          position: 'absolute',
          top: '-25px',
          left: '25px',
          background: '#38bdf8',
          color: '#0f0d1b',
          border: '3px solid #0f0d1b',
          borderRadius: '16px',
          padding: '4px 14px',
          boxShadow: '3px 3px 0px #0f0d1b',
          fontSize: '1rem',
          fontWeight: '800',
          animation: 'floatSticker 3s ease infinite alternate'
        }}>
          🔑 Member Door
        </div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #38bdf8 0%, #a78bfa 100%)',
            border: '3.5px solid #0f0d1b',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '5px 5px 0px #0f0d1b',
            animation: 'wiggle 2s ease infinite alternate'
          }}>
            <KeyRound size={36} color="#ffffff" />
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', color: '#fff' }}>
            Welcome Back! 👋
          </h2>
          <p style={{ color: '#c4b5fd', fontSize: '1rem', fontWeight: '600' }}>
            Ready to unlock your dashboard? 🗝️✨
          </p>
        </div>

        {/* Error Alert */}
        {formError && (
          <div style={{
            background: '#f43f5e',
            color: '#fff',
            border: '3px solid #0f0d1b',
            borderRadius: '18px',
            padding: '14px 18px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontWeight: '700',
            fontSize: '0.95rem',
            boxShadow: '4px 4px 0px #0f0d1b',
            animation: 'wiggle 0.3s ease'
          }}>
            <AlertCircle size={22} style={{ flexShrink: 0 }} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Address */}
          <div style={{ marginBottom: '22px' }}>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#38bdf8', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Your Registered Email ✉️
            </label>
            <div className="input-group" style={{ marginBottom: 0, position: 'relative' }}>
              <input
                type="email"
                className="input-cartoon"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Mail size={20} style={{ position: 'absolute', left: '16px', top: '15px', color: '#38bdf8' }} />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#facc15', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Your Secret Password 🔒
            </label>
            <div className="input-group" style={{ marginBottom: 0, position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="input-cartoon"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingRight: '46px' }}
                required
              />
              <Lock size={20} style={{ position: 'absolute', left: '16px', top: '15px', color: '#facc15' }} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '14px',
                  background: 'none',
                  border: 'none',
                  color: '#c4b5fd',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-cartoon-primary"
            disabled={isSubmitting}
            style={{ width: '100%', padding: '16px', fontSize: '1.15rem' }}
          >
            {isSubmitting ? (
              'Verifying Your Token... ⚡'
            ) : (
              <>
                <Rocket size={22} /> Launch Session! 🚀
              </>
            )}
          </button>
        </form>

        {/* Demo Token Security Badge */}
        <div style={{
          marginTop: '24px',
          padding: '12px 16px',
          borderRadius: '16px',
          background: '#181528',
          border: '2.5px solid #0f0d1b',
          fontSize: '0.85rem',
          fontWeight: '600',
          color: '#c4b5fd',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <Sparkles size={18} color="#facc15" />
          <span>Tokens are saved safely in localStorage upon login!</span>
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '1rem', fontWeight: '600', color: '#c4b5fd' }}>
          New here?{' '}
          <Link to="/register" style={{ color: '#ff6b9b', textDecoration: 'none', fontWeight: '800' }}>
            Create an Account! 🎈
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
