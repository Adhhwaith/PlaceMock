import React from 'react';
import {
  HelpCircle,
  Calendar,
  Award,
  TrendingUp,
  Clock,
  Play,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Code2,
  Brain,
  MessageSquare,
  Sparkles,
  Briefcase,
  Building,
  DollarSign,
  MapPin,
  Send,
} from 'lucide-react';

export default function StudentDashboard({
  user,
  stats,
  recentQuizzes,
  upcomingInterview,
  categories,
  drives = [],
  onRegister,
  onStartQuiz,
  onNavigate,
}) {
  const categoryIcons = {
    Aptitude: Brain,
    Technical: Code2,
    Programming: Code2,
    'Logical Reasoning': Brain,
    'Communication / HR': MessageSquare,
  };

  const displayName = user?.name ? user.name.split(' ')[0] : 'Candidate';

  return (
    <div>
      {/* Welcome Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #182e1e 0%, #151515 70%)',
          border: '1px solid rgba(29, 185, 84, 0.25)',
          borderRadius: 'var(--radius-xl)',
          padding: '28px 32px',
          marginBottom: '32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="badge badge-green">Candidate Preparation Portal</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
              {user?.department || user?.rollNumber || 'Batch 2024-2026 MCA'}
            </span>
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#fff' }}>
            Welcome back, {displayName}! 👋
          </h1>
          <p style={{ color: 'var(--text-subdued)', marginTop: '6px', maxWidth: '640px', fontSize: '0.92rem' }}>
            Your campus placement readiness score is tracking at <strong style={{ color: 'var(--accent-green)' }}>86%</strong>. 
            Review your upcoming mock interview slot or take a 20-question practice assessment.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-spotify" onClick={() => onNavigate('quizzes')}>
            <Play size={16} fill="#000" /> Start 20-Q Quiz
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('interviews')}>
            <Calendar size={16} /> Book Mock Interview
          </button>
        </div>
      </div>

      {/* 4 Example Dashboard Cards as specified in user requirements:
          - Quiz Score
          - Mock Interviews
          - Average Performance
          - Upcoming Interview */}
      <div className="stat-grid">
        {/* Card 1: Quiz Score */}
        <div className="stat-card" onClick={() => onNavigate('results')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper">
            <HelpCircle size={26} />
          </div>
          <div>
            <div className="stat-label">Quiz Score Avg</div>
            <div className="stat-value">{stats?.quizScoreAvg || '85%'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '4px' }}>
              ↑ +4% vs last week
            </div>
          </div>
        </div>

        {/* Card 2: Mock Interviews */}
        <div className="stat-card" onClick={() => onNavigate('interviews')} style={{ cursor: 'pointer' }}>
          <div
            className="stat-icon-wrapper"
            style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}
          >
            <Calendar size={26} />
          </div>
          <div>
            <div className="stat-label">Mock Interviews</div>
            <div className="stat-value">{stats?.mockInterviewsCount || '2'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '4px' }}>
              1 Completed • 1 Booked
            </div>
          </div>
        </div>

        {/* Card 3: Average Performance */}
        <div className="stat-card" onClick={() => onNavigate('feedback')} style={{ cursor: 'pointer' }}>
          <div
            className="stat-icon-wrapper"
            style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}
          >
            <Award size={26} />
          </div>
          <div>
            <div className="stat-label">Average Performance</div>
            <div className="stat-value">{stats?.averagePerformance || '86%'}</div>
            <div style={{ fontSize: '0.75rem', color: '#fbbf24', marginTop: '4px' }}>
              Rated "Day-1 Ready"
            </div>
          </div>
        </div>

        {/* Card 4: Upcoming Interview */}
        <div className="stat-card" onClick={() => onNavigate('interviews')} style={{ cursor: 'pointer' }}>
          <div
            className="stat-icon-wrapper"
            style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#f472b6' }}
          >
            <Clock size={26} />
          </div>
          <div>
            <div className="stat-label">Upcoming Interview</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              {upcomingInterview ? upcomingInterview.date : 'Oct 8, 02:30 PM'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              {upcomingInterview ? upcomingInterview.interviewType : 'HR Behavioral Mock'}
            </div>
          </div>
        </div>
      </div>

      {/* Placement Preparation Categories (Spotify Album / Playlist Grid style) */}
      <div style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>
              Placement Preparation Categories
            </h2>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.85rem' }}>
              Targeted modules curated by Placement Cell & Faculty with 20 questions each.
            </p>
          </div>
          <button
            className="btn-secondary"
            style={{ padding: '6px 14px', fontSize: '0.78rem' }}
            onClick={() => onNavigate('quizzes')}
          >
            View All Quizzes <ArrowRight size={14} />
          </button>
        </div>

        <div className="category-grid">
          {(categories || [
            { name: 'Aptitude', count: 20, readiness: '80%', color: '#3b82f6' },
            { name: 'Technical', count: 20, readiness: '88%', color: '#10b981' },
            { name: 'Programming', count: 20, readiness: '85%', color: '#8b5cf6' },
            { name: 'Logical Reasoning', count: 20, readiness: '95%', color: '#f59e0b' },
            { name: 'Communication / HR', count: 20, readiness: '84%', color: '#ec4899' },
          ]).map((cat) => {
            const Icon = categoryIcons[cat.name] || BookOpen;
            return (
              <div
                key={cat.name}
                className="category-card"
                onClick={() => onNavigate('quizzes')}
              >
                <div
                  className="category-badge-icon"
                  style={{ backgroundColor: `${cat.color || '#10b981'}22`, color: cat.color || '#10b981' }}
                >
                  <Icon size={22} />
                </div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: '#fff', marginBottom: '4px' }}>
                  {cat.name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', marginBottom: '12px' }}>
                  20 Questions Assessment
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Readiness:</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-green)' }}>{cat.readiness || '85%'}</span>
                </div>
                <div className="progress-bar-bg" style={{ height: '6px' }}>
                  <div
                    className="progress-bar-fill"
                    style={{ width: cat.readiness || '80%' }}
                  ></div>
                </div>

                <div className="play-badge" title="Start Category Quiz">
                  <Play size={18} fill="#000" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Campus Placement Drives Showcase */}
      <div style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
                <Briefcase size={11} style={{ marginRight: '3px' }} /> Active Hiring Drives
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)' }}>
                Official Campus Placements
              </span>
            </div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>
              Upcoming Campus Placement Drives
            </h2>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.85rem' }}>
              Top hiring partners conducting campus recruitment for engineering and MCA students.
            </p>
          </div>
          <button
            className="btn-spotify"
            style={{ padding: '8px 16px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            onClick={() => onNavigate('placement-drives')}
          >
            View All Drives <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {(drives || []).slice(0, 3).map((drive) => {
            const currentUserId = user?._id || user?.id || 'usr_student_01';
            const isRegistered = drive.registeredStudents?.includes(currentUserId);
            return (
              <div
                key={drive._id}
                className="sp-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '20px',
                  background: isRegistered
                    ? 'linear-gradient(180deg, rgba(29, 185, 84, 0.08) 0%, var(--bg-surface) 100%)'
                    : 'var(--bg-surface)',
                  border: isRegistered ? '1.5px solid var(--accent-green)' : '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  transition: 'var(--transition-smooth)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    {/* Company Logo */}
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-md)',
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        flexShrink: 0,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                      }}
                    >
                      {drive.companyLogo ? (
                        <img
                          src={drive.companyLogo}
                          alt={`${drive.companyName} logo`}
                          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = `<span style="color:#000;font-weight:900;font-size:1.1rem;">${drive.companyName.charAt(0)}</span>`;
                          }}
                        />
                      ) : (
                        <Building size={24} color="#333" />
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {drive.companyName}
                        </h4>
                        <span
                          style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: 'var(--accent-green)',
                            color: '#000',
                            fontSize: '10px',
                            fontWeight: 900,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          ✓
                        </span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={11} /> {drive.location || 'Multiple Locations'}
                      </div>
                    </div>

                    <span
                      className={`badge ${drive.status === 'REGISTRATIONS_OPEN' ? 'badge-green' : 'badge-blue'}`}
                      style={{ fontSize: '0.7rem' }}
                    >
                      {drive.status === 'REGISTRATIONS_OPEN' ? 'Open' : 'Upcoming'}
                    </span>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#fff', lineHeight: 1.3, marginBottom: '6px' }}>
                      {drive.designation}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          background: 'rgba(29, 185, 84, 0.12)',
                          color: 'var(--accent-green)',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                        }}
                      >
                        {drive.packageCtc || 'Competitive CTC'}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        <Calendar size={11} style={{ display: 'inline', marginRight: '3px' }} />
                        {drive.driveDate}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {drive.registeredStudents?.length || 0} registered
                  </span>

                  {isRegistered ? (
                    <span
                      style={{
                        color: 'var(--accent-green)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <CheckCircle2 size={14} /> Applied
                    </span>
                  ) : (
                    <button
                      onClick={() => onRegister ? onRegister(drive._id) : onNavigate('placement-drives')}
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--accent-green)',
                        color: 'var(--accent-green)',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Send size={12} /> Apply Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Section: Recent Quiz Results & Officer Feedback Highlight */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Recent Quiz Results */}
        <div className="sp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>Recent Quiz Results</h3>
            <button
              onClick={() => onNavigate('results')}
              style={{ background: 'none', border: 'none', color: 'var(--accent-green)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
            >
              See History
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {(recentQuizzes || []).map((att) => (
              <div
                key={att._id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#fff' }}>
                    {att.quizTitle}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
                    {att.category} • {att.correctCount} / {att.totalQuestions || 20} Correct
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span
                    className={`badge ${att.percentage >= 60 ? 'badge-green' : 'badge-red'}`}
                    style={{ fontSize: '0.8rem', padding: '4px 10px' }}
                  >
                    {att.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Officer Feedback Snippet */}
        <div className="sp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
              Latest Mock Interview Feedback
            </h3>
            <button
              onClick={() => onNavigate('feedback')}
              style={{ background: 'none', border: 'none', color: 'var(--accent-green)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
            >
              Full Report
            </button>
          </div>

          <div
            style={{
              background: 'var(--bg-surface-elevated)',
              borderRadius: 'var(--radius-lg)',
              padding: '18px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div>
                <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.95rem' }}>
                  Tier-1 Technical Mock Interview
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Evaluator: Dr. Ramesh Kulkarni (Faculty Interviewer)
                </div>
              </div>
              <div
                style={{
                  background: 'var(--accent-green)',
                  color: '#000',
                  fontWeight: 900,
                  fontSize: '1rem',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-pill)',
                }}
              >
                87 / 100
              </div>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-subdued)', lineHeight: '1.5', margin: '10px 0' }}>
              "Adwait demonstrated high technical competence and composure under pressure. His explanation of MERN stack state lifecycle was exemplary. Ready for Day-1 top-tier campus interviews."
            </p>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
              <span className="badge badge-green">Technical: 88</span>
              <span className="badge badge-blue">Communication: 84</span>
              <span className="badge badge-yellow">Confidence: 90</span>
              <span className="badge badge-green">Problem Solving: 86</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
