import React, { useState } from 'react';
import {
  TrendingUp,
  BarChart3,
  Award,
  HelpCircle,
  Users,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

export default function PlacementOfficerPerformanceMonitoring({
  feedbacks,
  attempts,
}) {
  const [activeFilter, setActiveFilter] = useState('ALL');

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Recruitment Intelligence</span>
            <span className="badge badge-blue">Cohort Analytics</span>
          </div>
          <h1 className="page-title">Placement Readiness & Performance Monitoring</h1>
          <p className="page-subtitle">
            Holistic cross-analysis of 20-question quiz metrics and one-on-one mock interview rubrics.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-label">Batch Day-1 Readiness</div>
            <div className="stat-value">88.5%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              ↑ +6.2% this quarter
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
            <HelpCircle size={26} />
          </div>
          <div>
            <div className="stat-label">Average Quiz Score</div>
            <div className="stat-value">16.8 / 20</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              84% average mark
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <Award size={26} />
          </div>
          <div>
            <div className="stat-label">Avg. Interview Score</div>
            <div className="stat-value">84.2 / 100</div>
            <div style={{ fontSize: '0.75rem', color: '#fbbf24', marginTop: '2px' }}>
              Tested across 4 rubrics
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <Users size={26} />
          </div>
          <div>
            <div className="stat-label">Candidates Evaluated</div>
            <div className="stat-value">{feedbacks.length + 42}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Detailed feedback filed
            </div>
          </div>
        </div>
      </div>

      {/* Visual Performance Trend Chart (Spotify-styled custom bar visualization) */}
      <div className="sp-card" style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
              Cohort Readiness Trajectory (Placement Drive 2026)
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
              Monthly performance tracking comparing Assessment Quiz mastery vs. Mock Interview execution.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '14px', fontSize: '0.78rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', background: 'var(--accent-green)', borderRadius: '2px' }}></span>
              <span style={{ color: '#fff' }}>Mock Interview Score</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', background: '#3b82f6', borderRadius: '2px' }}></span>
              <span style={{ color: '#fff' }}>20-Q Quiz Score</span>
            </div>
          </div>
        </div>

        {/* Bar chart comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', alignItems: 'flex-end', height: '180px', padding: '10px 0' }}>
          {[
            { month: 'July', quiz: 72, interview: 74 },
            { month: 'August', quiz: 78, interview: 80 },
            { month: 'September', quiz: 83, interview: 85 },
            { month: 'October (Current)', quiz: 86, interview: 88 },
          ].map((bar) => (
            <div key={bar.month} style={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '10px', height: '140px' }}>
                <div
                  style={{
                    width: '28px',
                    height: `${bar.interview}%`,
                    background: 'linear-gradient(180deg, var(--accent-green) 0%, #127536 100%)',
                    borderRadius: '6px 6px 0 0',
                    transition: 'height 0.4s ease',
                  }}
                  title={`Mock: ${bar.interview}%`}
                ></div>
                <div
                  style={{
                    width: '28px',
                    height: `${bar.quiz}%`,
                    background: 'linear-gradient(180deg, #60a5fa 0%, #2563eb 100%)',
                    borderRadius: '6px 6px 0 0',
                    transition: 'height 0.4s ease',
                  }}
                  title={`Quiz: ${bar.quiz}%`}
                ></div>
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff', marginTop: '10px' }}>
                {bar.month}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {bar.interview}% / {bar.quiz}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Candidate Evaluations Master Ledger */}
      <div className="sp-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
            Candidate Mock Interview & Placement Feedback Records ({feedbacks.length})
          </h3>
        </div>

        <div className="table-responsive">
          <table className="sp-table">
            <thead>
              <tr>
                <th>Student Candidate</th>
                <th>Interview Track</th>
                <th>Technical</th>
                <th>Communication</th>
                <th>Confidence</th>
                <th>Problem Solving</th>
                <th>Overall Score</th>
                <th>Recruiter Verdict</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb) => (
                <tr key={fb._id}>
                  <td>
                    <div style={{ fontWeight: 800, color: '#fff' }}>{fb.studentName}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{fb.date}</div>
                  </td>
                  <td>
                    <span className="badge badge-blue">{fb.interviewType}</span>
                  </td>
                  <td style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{fb.technicalScore}/100</td>
                  <td style={{ color: '#60a5fa', fontWeight: 700 }}>{fb.communicationScore}/100</td>
                  <td style={{ color: '#fbbf24', fontWeight: 700 }}>{fb.confidenceScore}/100</td>
                  <td style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{fb.problemSolvingScore}/100</td>
                  <td>
                    <span
                      style={{
                        background: 'var(--accent-green)',
                        color: '#000',
                        fontWeight: 900,
                        fontSize: '0.82rem',
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-pill)',
                      }}
                    >
                      {fb.overallScore} / 100
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-green">{fb.recommendation || 'Day-1 Ready'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
