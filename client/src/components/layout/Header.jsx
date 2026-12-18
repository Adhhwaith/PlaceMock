import React, { useState } from 'react';
import { Search, Bell, Shield, GraduationCap, Briefcase, Check, X, LogOut } from 'lucide-react';

export default function Header({
  currentRole,
  searchTerm,
  setSearchTerm,
  notifications,
  user,
  onOpenProfile,
  onLogout,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="top-header">
      {/* Search Input */}
      <div className="header-search">
        <Search size={17} color="var(--text-muted)" />
        <input
          type="text"
          placeholder="Search quizzes, topics, slots, questions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Header Actions */}
      <div className="header-actions">
        {/* Detected Account Role Badge */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span
            className="badge badge-green"
            style={{
              padding: '6px 14px',
              fontSize: '0.78rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              borderRadius: 'var(--radius-pill)',
              background: 'rgba(29, 185, 84, 0.12)',
              border: '1px solid rgba(29, 185, 84, 0.35)',
              color: 'var(--accent-green-bright)',
            }}
          >
            {currentRole === 'STUDENT' && <GraduationCap size={14} />}
            {currentRole === 'FACULTY' && <Briefcase size={14} />}
            {currentRole === 'PLACEMENT_OFFICER' && <Shield size={14} />}
            <span>
              {currentRole === 'STUDENT'
                ? 'Student Portal'
                : currentRole === 'FACULTY'
                ? 'Faculty Portal'
                : 'Placement Cell HQ'}
            </span>
          </span>
        </div>

        {/* Notifications Bell */}
        <div style={{ position: 'relative' }}>
          <button
            className="icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
          >
            <Bell size={18} />
            <span className="notif-dot"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: '48px',
                right: 0,
                width: '340px',
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                padding: '16px',
                zIndex: 200,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                  borderBottom: '1px solid var(--border-subtle)',
                  paddingBottom: '8px',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.85rem' }}>Notifications</div>
                <span className="badge badge-green">3 New</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(notifications || [
                  {
                    id: 1,
                    title: 'Mock Interview Feedback Received',
                    desc: 'Prof. Vikram Malhotra submitted your Technical Mock evaluation (87/100).',
                    time: '10m ago',
                  },
                  {
                    id: 2,
                    title: 'New Quiz Published',
                    desc: 'Full Stack Web & Database Technical Assessment (20 Qs) is now live.',
                    time: '1h ago',
                  },
                  {
                    id: 3,
                    title: 'RAG Ingestion Ready',
                    desc: 'Distributed systems paper parsed into 38 chunks with 6 questions suggested.',
                    time: 'Yesterday',
                  },
                ]).map((n, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '10px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#fff', marginBottom: '2px' }}>{n.title}</div>
                    <div style={{ color: 'var(--text-subdued)', fontSize: '0.75rem', lineHeight: '1.4' }}>
                      {n.message || n.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Pill */}
        <button
          onClick={onOpenProfile}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-pill)',
            padding: '4px 12px 4px 6px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '0.82rem',
            fontWeight: 600,
          }}
        >
          <img
            src={
              user?.avatar ||
              (currentRole === 'STUDENT'
                ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'
                : currentRole === 'FACULTY'
                ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80'
                : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80')
            }
            alt="User"
            style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <span>{user?.name?.split(' ')[0] || (currentRole === 'STUDENT' ? 'Adwait' : currentRole === 'FACULTY' ? 'Ramesh' : 'Vikram')}</span>
        </button>

        {/* Sign Out Button */}
        {onLogout && (
          <button
            onClick={onLogout}
            className="icon-btn"
            title="Sign Out / Switch Account"
            style={{ color: 'var(--text-subdued)', marginLeft: '2px' }}
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </header>
  );
}
