import React, { useState } from 'react';
import {
  Sparkles,
  Lock,
  Mail,
  User,
  GraduationCap,
  Briefcase,
  Shield,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Database,
  Phone,
  BookOpen,
} from 'lucide-react';
import { apiService } from '../../services/api';

export default function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('STUDENT'); // 'STUDENT' | 'FACULTY' | 'PLACEMENT_OFFICER'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    rollNumber: '',
    department: 'Master of Computer Applications',
    semester: 'Semester 3',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg('');
  };

  const submitLogin = async (email, password) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiService.login(email, password);
      if (res && res.success) {
        const detectedRole = res.user?.role || 'STUDENT';
        const roleLabel =
          detectedRole === 'STUDENT'
            ? 'Student'
            : detectedRole === 'FACULTY'
            ? 'Faculty'
            : 'Placement Officer';
        setSuccessMsg(`Welcome back, ${res.user.name}! Detected Role: ${roleLabel}. Logging in...`);
        setTimeout(() => {
          onLoginSuccess(res.user, res.token);
        }, 400);
      } else {
        setErrorMsg(res?.message || 'Invalid email or password.');
      }
    } catch (err) {
      setErrorMsg('Failed to connect to authentication server. Please check MongoDB & backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isLogin) {
      if (!formData.email || !formData.password) {
        return setErrorMsg('Please enter both your email address and password.');
      }
      await submitLogin(formData.email, formData.password);
    } else {
      // Registration validation
      if (!formData.name.trim()) {
        return setErrorMsg('Please enter your full name.');
      }
      if (!formData.email.trim()) {
        return setErrorMsg('Please enter a valid email address.');
      }
      if (!formData.password || formData.password.length < 6) {
        return setErrorMsg('Password must be at least 6 characters long.');
      }
      if (formData.password !== formData.confirmPassword) {
        return setErrorMsg('Passwords do not match. Please re-check.');
      }

      setLoading(true);
      try {
        const payload = {
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
          role,
          department: formData.department,
          rollNumber: formData.rollNumber || (role === 'STUDENT' ? `MCA-2024-${Math.floor(100 + Math.random() * 900)}` : `ID-${Math.floor(100 + Math.random() * 900)}`),
          phone: formData.phone,
        };

        const res = await apiService.register(payload);
        if (res && res.success) {
          setSuccessMsg('Account registered successfully! Redirecting...');
          setTimeout(() => {
            onLoginSuccess(res.user, res.token);
          }, 600);
        } else {
          setErrorMsg(res?.message || 'Registration failed. Email might already exist.');
        }
      } catch (err) {
        setErrorMsg('Error communicating with database during registration.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: 'var(--bg-canvas)',
        backgroundImage: `
          radial-gradient(circle at 15% 20%, rgba(29, 185, 84, 0.12) 0%, transparent 45%),
          radial-gradient(circle at 85% 80%, rgba(29, 185, 84, 0.08) 0%, transparent 50%),
          linear-gradient(180deg, rgba(18, 18, 18, 0.8) 0%, rgba(9, 9, 9, 0.98) 100%)
        `,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        color: 'var(--text-base)',
        fontFamily: 'var(--font-family)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'rgba(24, 24, 24, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg), 0 0 40px rgba(0, 0, 0, 0.8)',
          padding: '36px 32px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle accent top border glow */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '10%',
            right: '10%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, var(--accent-green), transparent)',
          }}
        />

        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, var(--accent-green) 0%, #15883e 100%)',
              boxShadow: 'var(--shadow-glow)',
              marginBottom: '14px',
            }}
          >
            <Sparkles size={28} color="#000" />
          </div>
          <h1
            style={{
              fontSize: '1.65rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#fff',
              margin: '0 0 6px 0',
            }}
          >
            PLACEMOCK PORTAL
          </h1>
          <p style={{ color: 'var(--text-subdued)', fontSize: '0.86rem', margin: 0 }}>
            Smart Placement Training & Mock Interview System
          </p>
        </div>

        {/* Tab Selector: Sign In vs Create Account */}
        <div
          style={{
            display: 'flex',
            background: 'var(--bg-surface-elevated)',
            padding: '4px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--border-subtle)',
            marginBottom: '24px',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            style={{
              flex: 1,
              padding: '9px 16px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: isLogin ? 'var(--accent-green)' : 'transparent',
              color: isLogin ? '#000' : 'var(--text-subdued)',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            style={{
              flex: 1,
              padding: '9px 16px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: !isLogin ? 'var(--accent-green)' : 'transparent',
              color: !isLogin ? '#000' : 'var(--text-subdued)',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Status Messages */}
        {errorMsg && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              background: 'rgba(241, 94, 108, 0.12)',
              border: '1px solid rgba(241, 94, 108, 0.35)',
              borderRadius: 'var(--radius-md)',
              color: '#ff8591',
              fontSize: '0.82rem',
              marginBottom: '18px',
            }}
          >
            <AlertCircle size={17} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              background: 'rgba(29, 185, 84, 0.12)',
              border: '1px solid rgba(29, 185, 84, 0.35)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--accent-green-bright)',
              fontSize: '0.82rem',
              marginBottom: '18px',
            }}
          >
            <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Sign In Role Hint */}
          {isLogin && (
            <div
              style={{
                fontSize: '0.78rem',
                color: 'var(--text-subdued)',
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Shield size={14} color="var(--accent-green)" />
              <span>Your portal role will be detected automatically upon sign in.</span>
            </div>
          )}

          {/* Role Selection - ONLY on registration page */}
          {!isLogin && (
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--text-subdued)',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                }}
              >
                Choose Your Account Role:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {[
                  { id: 'STUDENT', label: 'Student', icon: GraduationCap },
                  { id: 'FACULTY', label: 'Faculty', icon: Briefcase },
                  { id: 'PLACEMENT_OFFICER', label: 'Placement Officer', icon: Shield },
                ].map((r) => {
                  const Icon = r.icon;
                  const active = role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '10px 6px',
                        borderRadius: 'var(--radius-md)',
                        background: active ? 'rgba(29, 185, 84, 0.12)' : 'var(--bg-surface-elevated)',
                        border: active ? '1.5px solid var(--accent-green)' : '1px solid var(--border-subtle)',
                        color: active ? '#fff' : 'var(--text-subdued)',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)',
                      }}
                    >
                      <Icon size={18} color={active ? 'var(--accent-green)' : 'var(--text-muted)'} />
                      <span style={{ fontSize: '0.73rem', fontWeight: active ? 700 : 500, textAlign: 'center' }}>
                        {r.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Registration specific fields */}
          {!isLogin && (
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--text-subdued)',
                  marginBottom: '6px',
                }}
              >
                Full Name
              </label>
              <div style={{ position: 'relative' }}>
                <User
                  size={16}
                  color="var(--text-muted)"
                  style={{ position: 'absolute', left: '12px', top: '12px' }}
                />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Adwait Sharma"
                  className="sp-input"
                  style={{ width: '100%', paddingLeft: '36px' }}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--text-subdued)',
                marginBottom: '6px',
              }}
            >
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: '12px', top: '12px' }}
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={
                  isLogin
                    ? 'Enter your registered email'
                    : role === 'STUDENT'
                    ? 'student@placement.edu'
                    : role === 'FACULTY'
                    ? 'faculty@placement.edu'
                    : 'placement@placement.edu'
                }
                className="sp-input"
                style={{ width: '100%', paddingLeft: '36px' }}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--text-subdued)',
                marginBottom: '6px',
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: '12px', top: '12px' }}
              />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="sp-input"
                style={{ width: '100%', paddingLeft: '36px', paddingRight: '36px' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '11px',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Confirm Password (Registration only) */}
          {!isLogin && (
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--text-subdued)',
                  marginBottom: '6px',
                }}
              >
                Confirm Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={16}
                  color="var(--text-muted)"
                  style={{ position: 'absolute', left: '12px', top: '12px' }}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  className="sp-input"
                  style={{ width: '100%', paddingLeft: '36px' }}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          {/* Role-Specific Fields (Registration only) */}
          {!isLogin && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-subdued)',
                    marginBottom: '6px',
                  }}
                >
                  {role === 'STUDENT' ? 'Roll Number' : 'Employee ID'}
                </label>
                <input
                  type="text"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder={role === 'STUDENT' ? 'MCA-2024-042' : 'EMP-HQ-01'}
                  className="sp-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-subdued)',
                    marginBottom: '6px',
                  }}
                >
                  Phone Number
                </label>
                <div style={{ position: 'relative' }}>
                  <Phone
                    size={14}
                    color="var(--text-muted)"
                    style={{ position: 'absolute', left: '10px', top: '13px' }}
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="sp-input"
                    style={{ width: '100%', paddingLeft: '30px' }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="sp-btn sp-btn-primary"
            style={{
              width: '100%',
              padding: '13px',
              fontSize: '0.92rem',
              fontWeight: 800,
              marginTop: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? (
              <span>Connecting...</span>
            ) : isLogin ? (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight size={17} />
              </>
            ) : (
              <>
                <span>Complete Registration & Save to DB</span>
                <CheckCircle2 size={17} />
              </>
            )}
          </button>
        </form>

        {/* Footer Database Sync Indicator */}
        <div
          style={{
            marginTop: '24px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Database size={13} color="var(--accent-green)" />
            <span>Storage: MongoDB Atlas / Local</span>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              color: 'var(--accent-green)',
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--accent-green)',
              }}
            />
            Database Online
          </span>
        </div>
      </div>
    </div>
  );
}
