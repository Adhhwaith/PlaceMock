import React from 'react';
import { Award, Shield, CheckCircle2, TrendingUp, AlertCircle, Calendar } from 'lucide-react';

export default function StudentFeedback({ feedbacks }) {
  return (
    <div>
      <div className="page-hero">
        <div>
          <span className="badge badge-green">Faculty Interviewer Feedback</span>
          <h1 className="page-title">Mock Interview Evaluations</h1>
          <p className="page-subtitle">
            Detailed rubrics and feedback assessed by Faculty Interviewers to hone your recruitment readiness.
          </p>
        </div>
      </div>

      {feedbacks.length === 0 ? (
        <div className="sp-card" style={{ textAlign: 'center', padding: '40px' }}>
          <Award size={40} color="var(--accent-green)" style={{ margin: '0 auto 12px' }} />
          <div style={{ fontWeight: 800, color: '#fff', fontSize: '1.1rem' }}>No Evaluations Submitted Yet</div>
          <p style={{ color: 'var(--text-subdued)', marginTop: '4px', fontSize: '0.85rem' }}>
            Once you complete a mock interview session with a Faculty Interviewer, your detailed score card will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {feedbacks.map((fb) => (
            <div
              key={fb._id}
              className="sp-card"
              style={{
                border: '1px solid rgba(29, 185, 84, 0.25)',
                background: 'linear-gradient(180deg, #181818 0%, #131313 100%)',
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  borderBottom: '1px solid var(--border-subtle)',
                  paddingBottom: '18px',
                  marginBottom: '20px',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="badge badge-green">{fb.interviewType || 'Technical Mock'}</span>
                    <span className="badge badge-blue">Faculty Evaluation Report</span>
                  </div>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', marginTop: '6px' }}>
                    {fb.interviewType} Performance Report
                  </h2>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-subdued)', display: 'flex', gap: '16px', marginTop: '4px' }}>
                    <span>Interviewer: <strong>{fb.interviewerName || 'Dr. Ramesh Kulkarni (Faculty Interviewer)'}</strong></span>
                    <span>Date: <strong>{fb.date || '2026-10-04'}</strong></span>
                  </div>
                </div>

                {/* Overall Score Badge */}
                <div
                  style={{
                    background: 'var(--accent-green)',
                    color: '#000',
                    padding: '10px 24px',
                    borderRadius: 'var(--radius-pill)',
                    textAlign: 'center',
                    boxShadow: '0 4px 14px var(--accent-green-glow)',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Overall Score
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, lineHeight: '1.1' }}>
                    {fb.overallScore} <span style={{ fontSize: '0.9rem' }}>/ 100</span>
                  </div>
                </div>
              </div>

              {/* 4 Core Specific Performance Metrics */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px',
                  marginBottom: '24px',
                }}
              >
                {/* 1. Technical Knowledge */}
                <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', fontWeight: 700 }}>
                      1. Technical Knowledge
                    </span>
                    <strong style={{ color: 'var(--accent-green)', fontSize: '0.95rem' }}>
                      {fb.technicalScore} / 100
                    </strong>
                  </div>
                  <div className="progress-bar-bg" style={{ height: '6px' }}>
                    <div className="progress-bar-fill" style={{ width: `${fb.technicalScore}%` }}></div>
                  </div>
                </div>

                {/* 2. Communication */}
                <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', fontWeight: 700 }}>
                      2. Communication
                    </span>
                    <strong style={{ color: '#60a5fa', fontSize: '0.95rem' }}>
                      {fb.communicationScore} / 100
                    </strong>
                  </div>
                  <div className="progress-bar-bg" style={{ height: '6px' }}>
                    <div className="progress-bar-fill" style={{ width: `${fb.communicationScore}%`, background: '#3b82f6' }}></div>
                  </div>
                </div>

                {/* 3. Confidence */}
                <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', fontWeight: 700 }}>
                      3. Confidence
                    </span>
                    <strong style={{ color: '#fbbf24', fontSize: '0.95rem' }}>
                      {fb.confidenceScore} / 100
                    </strong>
                  </div>
                  <div className="progress-bar-bg" style={{ height: '6px' }}>
                    <div className="progress-bar-fill" style={{ width: `${fb.confidenceScore}%`, background: '#f59e0b' }}></div>
                  </div>
                </div>

                {/* 4. Problem Solving */}
                <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)', fontWeight: 700 }}>
                      4. Problem Solving
                    </span>
                    <strong style={{ color: 'var(--accent-green)', fontSize: '0.95rem' }}>
                      {fb.problemSolvingScore} / 100
                    </strong>
                  </div>
                  <div className="progress-bar-bg" style={{ height: '6px' }}>
                    <div className="progress-bar-fill" style={{ width: `${fb.problemSolvingScore}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Qualitative Feedback & Comments */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                {fb.strengths && (
                  <div style={{ background: 'rgba(29, 185, 84, 0.06)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(29, 185, 84, 0.2)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--accent-green)', fontSize: '0.82rem', marginBottom: '4px' }}>
                      Key Strengths
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-subdued)', lineHeight: '1.4' }}>
                      {fb.strengths}
                    </p>
                  </div>
                )}
                {fb.areasForImprovement && (
                  <div style={{ background: 'rgba(245, 158, 11, 0.06)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                    <div style={{ fontWeight: 700, color: '#fbbf24', fontSize: '0.82rem', marginBottom: '4px' }}>
                      Target Improvements
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-subdued)', lineHeight: '1.4' }}>
                      {fb.areasForImprovement}
                    </p>
                  </div>
                )}
              </div>

              {/* Detailed Officer Comments */}
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '16px 20px', borderRadius: '12px' }}>
                <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.85rem', marginBottom: '6px' }}>
                  Officer's Comprehensive Comments:
                </div>
                <p style={{ color: 'var(--text-subdued)', fontSize: '0.88rem', lineHeight: '1.6', fontStyle: 'italic' }}>
                  "{fb.comments}"
                </p>
                {fb.recommendation && (
                  <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status Recommendation:</span>
                    <span className="badge badge-green">{fb.recommendation}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
