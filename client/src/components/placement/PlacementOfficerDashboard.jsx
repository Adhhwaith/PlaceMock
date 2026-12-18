import React from 'react';
import {
  Users,
  Shield,
  HelpCircle,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Award,
  Video,
  PlusCircle,
  FileCheck,
  ArrowRight,
  Briefcase,
  Building,
  DollarSign,
  MapPin,
} from 'lucide-react';

export default function PlacementOfficerDashboard({
  user,
  stats,
  upcomingSlots,
  recentFeedback,
  drives = [],
  onNavigate,
}) {
  return (
    <div>
      {/* Officer Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1b262c 0%, #151515 70%)',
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
            <span className="badge badge-green">Central Placement Cell • Administration</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>Super User Access Control</span>
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#fff' }}>
            {user?.name || 'Prof. Vikram Malhotra'} (Placement Officer)
          </h1>
          <p style={{ color: 'var(--text-subdued)', marginTop: '6px', maxWidth: '640px', fontSize: '0.92rem' }}>
            Oversee department placement drives, publish hiring announcements with company logos and designations, track student applications, and manage campus user directories.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn-spotify" onClick={() => onNavigate('placement-drives')}>
            <Briefcase size={16} /> Placement Drives ({drives.length})
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('user-management')}>
            <Users size={16} /> Manage User Directory
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('performance-monitoring')}>
            <TrendingUp size={16} /> Performance Analytics
          </button>
        </div>
      </div>

      {/* Placement Officer Dashboard KPIs */}
      <div className="stat-grid">
        <div className="stat-card" onClick={() => onNavigate('user-management')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper">
            <Users size={26} />
          </div>
          <div>
            <div className="stat-label">Total Students</div>
            <div className="stat-value">{stats?.totalStudents || 130}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Active MCA Candidates
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('user-management')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
            <Shield size={26} />
          </div>
          <div>
            <div className="stat-label">Total Faculty</div>
            <div className="stat-value">{stats?.totalFaculty || 14}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              Active Coordinators
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('performance-monitoring')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#f472b6' }}>
            <HelpCircle size={26} />
          </div>
          <div>
            <div className="stat-label">Total Quizzes</div>
            <div className="stat-value">{stats?.totalQuizzes || 5}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              All 20-Q Screening
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('performance-monitoring')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <Calendar size={26} />
          </div>
          <div>
            <div className="stat-label">Active Mock Slots</div>
            <div className="stat-value">{stats?.upcomingInterviews || 2}</div>
            <div style={{ fontSize: '0.75rem', color: '#fbbf24', marginTop: '2px' }}>
              Conducted by Faculty
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('performance-monitoring')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <CheckCircle2 size={26} />
          </div>
          <div>
            <div className="stat-label">Completed Mocks</div>
            <div className="stat-value">{stats?.completedInterviews || 43}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Evaluated by Faculty
            </div>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('performance-monitoring')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-label">Placement Readiness</div>
            <div className="stat-value">{stats?.placementReadinessRate || '88.5%'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Day-1 Target Met
            </div>
          </div>
        </div>
      </div>

      {/* Campus Recruitment & Placement Drives Management Preview */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
                <Briefcase size={11} style={{ marginRight: '3px' }} /> Active Hiring Pipeline
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)' }}>
                {drives.length} Drives Published
              </span>
            </div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>
              Campus Placement Drives
            </h2>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.85rem' }}>
              Companies currently visiting for campus recruitment. Manage job designations, verified company logos, and applicant pools.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="btn-spotify"
              style={{ padding: '8px 16px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              onClick={() => onNavigate('placement-drives')}
            >
              <Briefcase size={14} /> Open Drive Manager <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {(drives || []).slice(0, 3).map((drive) => {
            const count = drive.registeredStudents?.length || 0;
            return (
              <div
                key={drive._id}
                className="sp-card"
                onClick={() => onNavigate('placement-drives')}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '20px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: 'var(--radius-md)',
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        flexShrink: 0,
                      }}
                    >
                      {drive.companyLogo ? (
                        <img
                          src={drive.companyLogo}
                          alt={drive.companyName}
                          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = `<span style="color:#000;font-weight:900;">${drive.companyName.charAt(0)}</span>`;
                          }}
                        />
                      ) : (
                        <Building size={22} color="#333" />
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {drive.companyName}
                        </h4>
                        <span style={{ color: 'var(--accent-green)', fontWeight: 900, fontSize: '11px' }}>✓</span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={11} /> {drive.location || 'Multiple Locations'}
                      </div>
                    </div>

                    <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>
                      {drive.status === 'REGISTRATIONS_OPEN' ? 'Open' : drive.status}
                    </span>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#fff', marginBottom: '6px', lineHeight: 1.3 }}>
                      {drive.designation}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          background: 'rgba(29, 185, 84, 0.12)',
                          color: 'var(--accent-green)',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                        }}
                      >
                        {drive.packageCtc}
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
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Users size={12} /> {count} Student Applicant{count === 1 ? '' : 's'}
                  </span>
                  <span style={{ fontSize: '0.76rem', color: 'var(--accent-green)', fontWeight: 700 }}>
                    Manage Details →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Section: Campus Mock Interview Activity & Recent Feedback Feed */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Campus Mock Sessions Scheduled with Faculty */}
        <div className="sp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>Campus Mock Interview Schedule</h3>
            <span className="badge badge-green">Faculty Led</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {(upcomingSlots || []).length === 0 ? (
              <div style={{ color: 'var(--text-subdued)', padding: '24px', textAlign: 'center', fontSize: '0.85rem' }}>
                No active mock interview sessions scheduled.
              </div>
            ) : (
              (upcomingSlots || []).map((slot) => (
                <div
                  key={slot._id}
                  style={{
                    padding: '14px 18px',
                    background: 'var(--bg-surface-elevated)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="badge badge-blue">{slot.interviewType}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--accent-green)', fontWeight: 700 }}>
                      {slot.date} • {slot.startTime}
                    </span>
                  </div>

                  <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.92rem' }}>
                    Candidate: {slot.bookedByName || 'Adwait Sharma'}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
                    {slot.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Faculty Interviewer: {slot.interviewerName || 'Dr. Ramesh Kulkarni (Faculty)'}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recently Submitted Faculty Evaluations */}
        <div className="sp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
              Recent Faculty Evaluations
            </h3>
            <button
              onClick={() => onNavigate('performance-monitoring')}
              style={{ background: 'none', border: 'none', color: 'var(--accent-green)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
            >
              All Evaluations <ArrowRight size={13} style={{ display: 'inline' }} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {(recentFeedback || []).length === 0 ? (
              <div style={{ color: 'var(--text-subdued)', padding: '24px', textAlign: 'center', fontSize: '0.85rem' }}>
                No interview evaluations recorded yet.
              </div>
            ) : (
              (recentFeedback || []).map((fb) => (
                <div
                  key={fb._id}
                  style={{
                    padding: '14px',
                    background: 'var(--bg-surface-elevated)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div>
                      <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.9rem' }}>
                        {fb.studentName || 'Adwait Sharma'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Evaluated by: {fb.interviewerName || 'Dr. Ramesh Kulkarni (Faculty)'}
                      </div>
                    </div>
                    <div
                      style={{
                        background: 'var(--accent-green)',
                        color: '#000',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-pill)',
                      }}
                    >
                      Score: {fb.overallScore} / 100
                    </div>
                  </div>

                  <p style={{ fontSize: '0.8rem', color: 'var(--text-subdued)', lineHeight: '1.4' }}>
                    "{fb.comments}"
                  </p>

                  <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                    <span className="badge badge-green" style={{ fontSize: '0.68rem' }}>Tech: {fb.technicalScore}</span>
                    <span className="badge badge-blue" style={{ fontSize: '0.68rem' }}>Comm: {fb.communicationScore}</span>
                    <span className="badge badge-yellow" style={{ fontSize: '0.68rem' }}>Conf: {fb.confidenceScore}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
