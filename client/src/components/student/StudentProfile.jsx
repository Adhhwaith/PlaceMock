import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  BookOpen,
  Award,
  CheckCircle2,
  Edit3,
  Save,
  Shield,
  GraduationCap,
  Briefcase,
  Building,
} from 'lucide-react';

export default function StudentProfile({ user, onUpdateProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    rollNumber: user?.rollNumber || '',
    department: user?.department || '',
    semester: user?.semester || '',
    cgpa: user?.cgpa !== undefined ? user?.cgpa : 8.5,
    bio: user?.bio || '',
    targetCompanies: Array.isArray(user?.targetCompanies)
      ? user.targetCompanies.join(', ')
      : user?.targetCompanies || '',
    avatar: user?.avatar || '',
  });

  // Keep form data synchronized whenever the logged-in user changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        rollNumber: user.rollNumber || (user.role === 'STUDENT' ? 'MCA-2024-042' : 'EMP-HQ-01'),
        department: user.department || (user.role === 'STUDENT' ? 'Master of Computer Applications' : 'Central Placement Cell'),
        semester: user.semester || (user.role === 'STUDENT' ? 'Semester 3' : 'N/A'),
        cgpa: user.cgpa !== undefined ? user.cgpa : 8.5,
        bio: user.bio || `Registered ${user.role || 'Member'} in Placement Preparation Portal.`,
        targetCompanies: Array.isArray(user.targetCompanies)
          ? user.targetCompanies.join(', ')
          : user.targetCompanies || (user.role === 'STUDENT' ? 'Google, Microsoft, Amazon, Cisco, Oracle' : ''),
        avatar: user.avatar || '',
      });
    }
  }, [user]);

  const handleSave = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (onUpdateProfile) {
      const payload = {
        _id: user?._id,
        email: user?.email || formData.email,
        ...formData,
        targetCompanies: formData.targetCompanies
          ? (typeof formData.targetCompanies === 'string'
              ? formData.targetCompanies.split(',').map((s) => s.trim()).filter(Boolean)
              : formData.targetCompanies)
          : [],
      };
      onUpdateProfile(payload);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
    setIsEditing(false);
  };

  const userRole = user?.role || 'STUDENT';
  const roleLabel =
    userRole === 'STUDENT'
      ? 'Student Candidate'
      : userRole === 'FACULTY'
      ? 'Faculty Coordinator'
      : 'Placement Officer';

  const avatarUrl =
    formData.avatar ||
    user?.avatar ||
    (userRole === 'STUDENT'
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'
      : userRole === 'FACULTY'
      ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80'
      : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80');

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="badge badge-green">
              {userRole === 'STUDENT' && <GraduationCap size={13} style={{ marginRight: '4px' }} />}
              {userRole === 'FACULTY' && <Briefcase size={13} style={{ marginRight: '4px' }} />}
              {userRole === 'PLACEMENT_OFFICER' && <Shield size={13} style={{ marginRight: '4px' }} />}
              {roleLabel}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
              Logged-in Account Details
            </span>
          </div>
          <h1 className="page-title">Profile Management</h1>
          <p className="page-subtitle">
            Manage your personal profile, institutional credentials, and placement records.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {saveSuccess && (
            <span style={{ color: 'var(--accent-green-bright)', fontSize: '0.82rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={16} /> Saved!
            </span>
          )}
          <button
            className={isEditing ? 'btn-spotify' : 'btn-secondary'}
            onClick={() => (isEditing ? handleSave({ preventDefault: () => {} }) : setIsEditing(true))}
          >
            {isEditing ? (
              <>
                <Save size={16} /> Save Changes
              </>
            ) : (
              <>
                <Edit3 size={16} /> Edit Profile
              </>
            )}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '28px' }}>
        {/* Profile Card Summary */}
        <div className="sp-card" style={{ textAlign: 'center', height: 'fit-content' }}>
          <img
            src={avatarUrl}
            alt={formData.name || 'User Avatar'}
            style={{
              width: '110px',
              height: '110px',
              borderRadius: '50%',
              margin: '0 auto 16px',
              border: '3px solid var(--accent-green)',
              objectFit: 'cover',
            }}
          />
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
            {formData.name || 'Account User'}
          </h2>
          <div style={{ color: 'var(--accent-green)', fontSize: '0.85rem', fontWeight: 700, marginTop: '2px' }}>
            {formData.rollNumber || (userRole === 'STUDENT' ? 'Roll No. Not Set' : 'Staff ID')}
          </div>
          <div style={{ color: 'var(--text-subdued)', fontSize: '0.8rem', marginTop: '4px' }}>
            {formData.department || 'Master of Computer Applications'}
          </div>

          <div
            style={{
              margin: '20px 0',
              padding: '14px',
              background: 'var(--bg-surface-elevated)',
              borderRadius: '12px',
              display: 'flex',
              justifyContent: 'space-around',
            }}
          >
            {userRole === 'STUDENT' ? (
              <>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>CURRENT CGPA</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--accent-green)' }}>
                    {formData.cgpa || '8.5'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>READINESS</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#fff' }}>
                    88%
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>ACCESS ROLE</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                    {userRole === 'FACULTY' ? 'Faculty' : 'Placement Head'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>STATUS</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
                    Active
                  </div>
                </div>
              </>
            )}
          </div>

          <p style={{ fontSize: '0.82rem', color: 'var(--text-subdued)', lineHeight: '1.5', fontStyle: 'italic' }}>
            "{formData.bio || 'Placement Portal Account'}"
          </p>
        </div>

        {/* Detailed Sections (Personal & Academic/Institutional) */}
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Section 1: Personal Information */}
          <div className="sp-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '18px' }}>
              Personal Information
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="sp-form-group">
                <label className="sp-label">Full Name</label>
                <input
                  type="text"
                  className="sp-input"
                  value={formData.name}
                  disabled={!isEditing}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="sp-form-group">
                <label className="sp-label">Email Address (Registered Login)</label>
                <input
                  type="email"
                  className="sp-input"
                  value={formData.email}
                  disabled
                  title="Institutional primary login email"
                />
              </div>
              <div className="sp-form-group">
                <label className="sp-label">Contact Phone</label>
                <input
                  type="text"
                  className="sp-input"
                  value={formData.phone}
                  disabled={!isEditing}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div className="sp-form-group">
                <label className="sp-label">Professional Bio / Focus</label>
                <input
                  type="text"
                  className="sp-input"
                  value={formData.bio}
                  disabled={!isEditing}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell recruiters about your focus areas"
                />
              </div>
              {isEditing && (
                <div className="sp-form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="sp-label">Profile Avatar Image URL (Optional)</label>
                  <input
                    type="url"
                    className="sp-input"
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                    placeholder="https://images.unsplash.com/... or paste custom avatar image link"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Academic / Institutional Credentials */}
          <div className="sp-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '18px' }}>
              {userRole === 'STUDENT' ? 'Academic Credentials' : 'Institutional Designation'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="sp-form-group">
                <label className="sp-label">
                  {userRole === 'STUDENT' ? 'Roll Number / PRN' : 'Staff / Officer ID'}
                </label>
                <input
                  type="text"
                  className="sp-input"
                  value={formData.rollNumber}
                  disabled={!isEditing}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                />
              </div>
              <div className="sp-form-group">
                <label className="sp-label">Department / School</label>
                <input
                  type="text"
                  className="sp-input"
                  value={formData.department}
                  disabled={!isEditing}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                />
              </div>

              {userRole === 'STUDENT' ? (
                <>
                  <div className="sp-form-group">
                    <label className="sp-label">Current Semester</label>
                    <input
                      type="text"
                      className="sp-input"
                      value={formData.semester}
                      disabled={!isEditing}
                      onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    />
                  </div>
                  <div className="sp-form-group">
                    <label className="sp-label">Cumulative GPA (CGPA)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="sp-input"
                      value={formData.cgpa}
                      disabled={!isEditing}
                      onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </>
              ) : (
                <div className="sp-form-group">
                  <label className="sp-label">Designation / Role Title</label>
                  <input
                    type="text"
                    className="sp-input"
                    value={userRole === 'FACULTY' ? 'Assistant Professor & Placement Coordinator' : 'Central Placement Officer & Head Evaluator'}
                    disabled
                  />
                </div>
              )}
            </div>

            {userRole === 'STUDENT' && (
              <div className="sp-form-group" style={{ marginTop: '14px' }}>
                <label className="sp-label">Target Companies & Dream Recruiters</label>
                <input
                  type="text"
                  className="sp-input"
                  value={formData.targetCompanies}
                  disabled={!isEditing}
                  onChange={(e) => setFormData({ ...formData, targetCompanies: e.target.value })}
                  placeholder="Google, Microsoft, Amazon, Cisco, TCS Digital"
                />
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
