import React from 'react';
import {
  LayoutDashboard,
  HelpCircle,
  FileText,
  Calendar,
  Award,
  Trophy,
  User,
  BookOpen,
  Brain,
  Database,
  Sliders,
  TrendingUp,
  Users,
  ShieldCheck,
  CheckCircle2,
  LogOut,
  Sparkles,
  Briefcase,
} from 'lucide-react';

export default function Sidebar({ currentRole, activeTab, setActiveTab, user, onLogout }) {
  // Navigation links configured for the 3 distinct roles:
  const studentNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'placement-drives', label: 'Placement Drives', icon: Briefcase, badge: 'Drives' },
    { id: 'quizzes', label: 'Quizzes (20 Qs)', icon: HelpCircle, badge: 'Active' },
    { id: 'results', label: 'Results & Attempts', icon: FileText },
    { id: 'interviews', label: 'Mock Interviews', icon: Calendar, badge: 'Book' },
    { id: 'feedback', label: 'Faculty Feedback', icon: Award },
    { id: 'leaderboard', label: 'Leaderboards', icon: Trophy },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  const facultyNav = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'study-materials', label: 'Study Materials', icon: BookOpen },
    { id: 'rag-generator', label: 'RAG Question AI', icon: Brain, badge: 'AI' },
    { id: 'question-bank', label: 'Question Bank', icon: Database },
    { id: 'quiz-management', label: 'Quiz Management', icon: Sliders },
    { id: 'slot-management', label: 'Interview Slots', icon: Calendar },
    { id: 'mock-interviews', label: 'Conduct Mocks', icon: CheckCircle2, badge: 'Interviewer' },
    { id: 'student-performance', label: 'Student Scores', icon: TrendingUp },
    { id: 'profile', label: 'Faculty Profile', icon: User },
  ];

  const placementOfficerNav = [
    { id: 'dashboard', label: 'Placement HQ', icon: LayoutDashboard },
    { id: 'placement-drives', label: 'Placement Drives', icon: Briefcase, badge: 'Active' },
    { id: 'user-management', label: 'User Directory', icon: Users },
    { id: 'performance-monitoring', label: 'Performance Analytics', icon: TrendingUp },
    { id: 'profile', label: 'Officer Profile', icon: ShieldCheck },
  ];

  const navItems =
    currentRole === 'STUDENT'
      ? studentNav
      : currentRole === 'FACULTY'
      ? facultyNav
      : placementOfficerNav;

  const roleLabel =
    currentRole === 'STUDENT'
      ? 'Student Portal'
      : currentRole === 'FACULTY'
      ? 'Faculty Console'
      : 'Placement Officer';

  return (
    <aside className="sidebar">
      {/* Brand Crest */}
      <div className="brand-badge">
        <div className="brand-icon-box">
          <Sparkles size={20} />
        </div>
        <div>
          <div className="brand-title">PLACEMOCK</div>
          <div className="brand-sub">{roleLabel}</div>
        </div>
      </div>

      {/* Navigation Group */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        <div className="nav-group-title">Navigation</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              style={{ width: '100%', background: 'none', textAlign: 'left' }}
            >
              <Icon className="nav-icon" size={19} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          );
        })}
      </div>

      {/* Database Connection Status */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '10px',
          padding: '8px 12px',
          fontSize: '0.73rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        title="Database status (MongoDB smart_placement_db)"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-subdued)' }}>
          <Database size={13} color="var(--accent-green)" />
          <span>MongoDB</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--accent-green)', fontWeight: 700 }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)' }}></span>
          <span>Connected</span>
        </div>
      </div>

      {/* Role Badge Indicator */}
      <div
        style={{
          background: 'rgba(29, 185, 84, 0.08)',
          border: '1px solid rgba(29, 185, 84, 0.25)',
          borderRadius: '12px',
          padding: '12px 14px',
          fontSize: '0.78rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-green)', fontWeight: 700 }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)' }}></span>
          Active Role: {currentRole}
        </div>
        <p style={{ color: 'var(--text-subdued)', marginTop: '4px', fontSize: '0.72rem' }}>
          {currentRole === 'STUDENT' && 'Practice 20-Q quizzes & attend mock interviews.'}
          {currentRole === 'FACULTY' && 'Upload docs & approve RAG questions.'}
          {currentRole === 'PLACEMENT_OFFICER' && 'Conduct interviews & manage readiness.'}
        </p>
      </div>

      {/* Bottom User Card */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: 'auto' }}>
        <div
          className="sidebar-user"
          onClick={() => setActiveTab('profile')}
          style={{ flex: 1, margin: 0, overflow: 'hidden' }}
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
            alt="Avatar"
            className="user-avatar"
          />
          <div className="sidebar-user-details" style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#fff', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              {user?.name || (currentRole === 'STUDENT' ? 'Adwait Sharma' : currentRole === 'FACULTY' ? 'Dr. Ramesh Kulkarni' : 'Prof. Vikram Malhotra')}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-subdued)' }}>
              {currentRole}
            </div>
          </div>
        </div>

        {onLogout && (
          <button
            onClick={onLogout}
            title="Log Out / Switch User"
            style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition-smooth)',
            }}
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </aside>
  );
}
