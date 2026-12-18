import React from 'react';
import {
  HelpCircle,
  Database,
  Users,
  TrendingUp,
  Brain,
  BookOpen,
  ArrowRight,
  PlusCircle,
  Sparkles,
  CheckCircle2,
  Calendar,
  Video,
  Award,
} from 'lucide-react';

export default function FacultyDashboard({
  user,
  stats,
  recentActivity,
  upcomingSlots,
  onNavigate,
  onOpenAddQuestion,
  onOpenUploadDoc,
  onOpenCreateSlot,
  onOpenConductInterview,
}) {
  const bookedUpcoming = (upcomingSlots || []).filter((s) => s.isBooked);

  return (
    <div>
      {/* Faculty Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1f271b 0%, #151515 70%)',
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
            <span className="badge badge-green">Faculty Placement Coordinator • Mock Interviewer</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>Interviewer Station</span>
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#fff' }}>
            Welcome, {user?.name || 'Dr. Ramesh Kulkarni'}
          </h1>
          <p style={{ color: 'var(--text-subdued)', marginTop: '6px', maxWidth: '640px', fontSize: '0.92rem' }}>
            Manage campus placement assessments, review AI RAG questions, publish mock interview slots, and evaluate student candidates with 5-metric rubrics.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn-spotify" onClick={onOpenCreateSlot}>
            <Calendar size={16} /> Create Interview Slot
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('mock-interviews')}>
            <CheckCircle2 size={16} /> Conduct Mocks
          </button>
          <button className="btn-secondary" onClick={onOpenAddQuestion}>
            <PlusCircle size={16} /> Add Question
          </button>
          <button className="btn-secondary" onClick={onOpenUploadDoc}>
            <BookOpen size={16} /> Upload Material
          </button>
        </div>
      </div>

      {/* Faculty Dashboard Stats Grid */}
      <div className="stat-grid">
        <div className="stat-card" onClick={() => onNavigate('mock-interviews')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(29, 185, 84, 0.15)', color: 'var(--accent-green)' }}>
            <Calendar size={26} />
          </div>
          <div>
            <div className="stat-label">Active Mock Sessions</div>
            <div className="stat-value">{bookedUpcoming.length}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Student reservations
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('quiz-management')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper">
            <HelpCircle size={26} />
          </div>
          <div>
            <div className="stat-label">Total Quizzes</div>
            <div className="stat-value">{stats?.totalQuizzes || 5}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              All 20-Q Format
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('question-bank')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
            <Database size={26} />
          </div>
          <div>
            <div className="stat-label">Total Questions</div>
            <div className="stat-value">{stats?.totalQuestions || 120}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              {stats?.approvedQuestions || 116} Approved
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('rag-generator')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#f472b6' }}>
            <Brain size={26} />
          </div>
          <div>
            <div className="stat-label">Pending RAG Qs</div>
            <div className="stat-value">{stats?.pendingRagQuestions || 2}</div>
            <div style={{ fontSize: '0.75rem', color: '#f472b6', marginTop: '2px' }}>
              Needs Review
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('student-performance')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <Users size={26} />
          </div>
          <div>
            <div className="stat-label">Student Attempts</div>
            <div className="stat-value">{stats?.studentParticipation || 239}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              Active engagement
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('student-performance')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-label">Average Performance</div>
            <div className="stat-value">{stats?.averageQuizPerformance || '78.4%'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Pass threshold: 60%
            </div>
          </div>
        </div>
      </div>

      {/* Scheduled Mock Interviews Section for Faculty */}
      {bookedUpcoming.length > 0 && (
        <div className="sp-card" style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                Upcoming Student Mock Interviews ({bookedUpcoming.length})
              </h3>
              <p style={{ color: 'var(--text-subdued)', fontSize: '0.8rem', marginTop: '2px' }}>
                Candidate interview sessions ready to be conducted and evaluated
              </p>
            </div>
            <button
              onClick={() => onNavigate('mock-interviews')}
              className="btn-secondary"
              style={{ padding: '6px 14px', fontSize: '0.78rem' }}
            >
              View Interviewer Station <ArrowRight size={13} style={{ display: 'inline' }} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
            {bookedUpcoming.slice(0, 3).map((slot) => (
              <div
                key={slot._id}
                style={{
                  padding: '16px',
                  background: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="badge badge-blue">{slot.interviewType}</span>
                    <span className={`badge ${slot.feedbackSubmitted ? 'badge-green' : 'badge-yellow'}`}>
                      {slot.feedbackSubmitted ? 'EVALUATED' : 'PENDING'}
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.98rem' }}>
                    Candidate: {slot.bookedByName || 'Adwait Sharma'}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', marginTop: '4px' }}>
                    {slot.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--accent-green)', marginTop: '4px' }}>
                    📅 {slot.date} at {slot.startTime}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                  {slot.meetingLink && (
                    <a
                      href={slot.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.75rem', textDecoration: 'none' }}
                    >
                      <Video size={13} color="var(--accent-green)" /> Video Room
                    </a>
                  )}
                  <button
                    className="btn-spotify"
                    style={{ padding: '6px 14px', fontSize: '0.75rem', flex: 1 }}
                    onClick={() => onOpenConductInterview(slot)}
                  >
                    <Award size={13} /> {slot.feedbackSubmitted ? 'Update Feedback' : 'Evaluate'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Two Column Layout: Recent Placement Activity & Question Bank Categories */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Recent Activity */}
        <div className="sp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>Recent Placement Activity</h3>
            <span className="badge badge-green">Live Log</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {(recentActivity || [
              { id: 1, action: 'Mock Interview Conducted', text: 'Submitted 5-metric evaluation for Adwait Sharma (Score: 87/100)', time: '1 hour ago' },
              { id: 2, action: 'Quiz Published', text: 'Published "Full Stack Web Assessment" (20 questions)', time: '3 hours ago' },
              { id: 3, action: 'RAG Ingestion', text: 'Processed PDF into 20 questions grounded in syllabus', time: 'Yesterday' },
              { id: 4, action: 'Slot Published', text: 'Opened 3 mock interview slots for Technical & HR rounds', time: '2 days ago' },
            ]).map((act) => (
              <div
                key={act.id}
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
                  <span className="badge badge-blue" style={{ fontSize: '0.68rem', marginBottom: '4px' }}>
                    {act.action}
                  </span>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#fff', marginTop: '2px' }}>
                    {act.text}
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Question Bank Categories Distribution */}
        <div className="sp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>Question Bank Balance</h3>
            <button
              onClick={() => onNavigate('question-bank')}
              style={{ background: 'none', border: 'none', color: 'var(--accent-green)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
            >
              Open Bank <ArrowRight size={13} style={{ display: 'inline' }} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { name: 'Technical', count: 26, pct: '92%' },
              { name: 'Programming', count: 24, pct: '88%' },
              { name: 'Aptitude', count: 25, pct: '90%' },
              { name: 'Logical Reasoning', count: 23, pct: '84%' },
              { name: 'Communication / HR', count: 22, pct: '80%' },
            ].map((c) => (
              <div key={c.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{c.name}</span>
                  <span style={{ color: 'var(--text-subdued)' }}>{c.count} Questions</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: c.pct }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
