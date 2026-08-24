import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Eye, EyeOff, Sparkles, AlertCircle, Rocket, Smile, Star } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const { register, setError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setError('');

    if (!name || !email || !password) {
      setFormError('Oopsie! Please fill in all the cute boxes 🌸');
      return;
    }

    if (password.length < 6) {
      setFormError('Make your password at least 6 characters strong! 🔐');
      return;
    }

    setIsSubmitting(true);
    const result = await register(name, email, password);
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
        maxWidth: '480px',
        padding: '44px 36px',
        position: 'relative'
      }}>
        {/* Floating Top Emoji */}
        <div style={{
          position: 'absolute',
          top: '-25px',
          right: '25px',
          background: '#facc15',
          border: '3px solid #0f0d1b',
          borderRadius: '16px',
          padding: '4px 12px',
          boxShadow: '3px 3px 0px #0f0d1b',
          fontSize: '1.2rem',
          animation: 'floatSticker 2.5s ease infinite alternate'
        }}>
          🍬 Signup Fun!
        </div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #ff6b9b 0%, #a78bfa 100%)',
            border: '3.5px solid #0f0d1b',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '5px 5px 0px #0f0d1b',
            animation: 'wiggle 2s ease infinite alternate'
          }}>
            <Smile size={36} color="#ffffff" />
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', color: '#fff' }}>
            Join The Club! 🎈
          </h2>
          <p style={{ color: '#c4b5fd', fontSize: '1rem', fontWeight: '600' }}>
            Create your account in 3 seconds flat! ✨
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
          {/* Full Name */}
          <div style={{ marginBottom: '22px' }}>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#facc15', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Full Name 👤
            </label>
            <div className="input-group" style={{ marginBottom: 0, position: 'relative' }}>
              <input
                type="text"
                className="input-cartoon"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <User size={20} style={{ position: 'absolute', left: '16px', top: '15px', color: '#ff6b9b' }} />
            </div>
          </div>

          {/* Email Address */}
          <div style={{ marginBottom: '22px' }}>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#38bdf8', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Email Address ✉️
            </label>
            <div className="input-group" style={{ marginBottom: 0, position: 'relative' }}>
              <input
                type="email"
                className="input-cartoon"
                placeholder="kitty@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Mail size={20} style={{ position: 'absolute', left: '16px', top: '15px', color: '#38bdf8' }} />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#34d399', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Secret Password 🔑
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
              <Lock size={20} style={{ position: 'absolute', left: '16px', top: '15px', color: '#34d399' }} />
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

          {/* Cute badges check */}
          <div style={{
            marginBottom: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            justifyContent: 'center'
          }}>
            <span className="cartoon-badge badge-pop-pink">
              <Sparkles size={12} /> Bcrypt Hashing
            </span>
            <span className="cartoon-badge badge-pop-cyan">
              <Star size={12} /> JWT Auth
            </span>
            <span className="cartoon-badge badge-pop-mint">
              <Rocket size={12} /> Instant Access
            </span>
          </div>

          <button
            type="submit"
            className="btn-cartoon-primary"
            disabled={isSubmitting}
            style={{ width: '100%', padding: '16px', fontSize: '1.15rem' }}
          >
            {isSubmitting ? (
              'Creating Your Magic Pass... ✨'
            ) : (
              <>
                <Rocket size={22} /> Create My Account! 🎉
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '28px', fontSize: '1rem', fontWeight: '600', color: '#c4b5fd' }}>
          Already a member?{' '}
          <Link to="/login" style={{ color: '#facc15', textDecoration: 'none', fontWeight: '800' }}>
            Log In Here! 🚀
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
