import React from 'react';
import { Award, CheckCircle2, XCircle, Clock, Calendar, TrendingUp } from 'lucide-react';

export default function StudentResults({ attempts }) {
  const totalAttempts = attempts.length;
  const avgPercentage = totalAttempts
    ? Math.round(attempts.reduce((acc, curr) => acc + curr.percentage, 0) / totalAttempts)
    : 85;
  const passedCount = attempts.filter((a) => a.percentage >= 60).length;

  return (
    <div>
      <div className="page-hero">
        <div>
          <span className="badge badge-green">Assessment Analytics</span>
          <h1 className="page-title">Quiz Results & Attempt History</h1>
          <p className="page-subtitle">
            Comprehensive breakdown of scores, correct and wrong answers across all your attempts.
          </p>
        </div>
      </div>

      {/* Summary KPI Bar */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <Award size={26} />
          </div>
          <div>
            <div className="stat-label">Total Attempts</div>
            <div className="stat-value">{totalAttempts}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-label">Average Score</div>
            <div className="stat-value">{avgPercentage}%</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <CheckCircle2 size={26} />
          </div>
          <div>
            <div className="stat-label">Tests Passed</div>
            <div className="stat-value">{passedCount} / {totalAttempts}</div>
          </div>
        </div>
      </div>

      {/* Attempts Table */}
      <div className="sp-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>Past Quiz Submissions</h3>
        </div>

        <div className="table-responsive">
          <table className="sp-table">
            <thead>
              <tr>
                <th>Quiz Title & Category</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Correct</th>
                <th>Wrong</th>
                <th>Status</th>
                <th>Date Taken</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((att) => (
                <tr key={att._id}>
                  <td>
                    <div style={{ fontWeight: 700, color: '#fff' }}>{att.quizTitle}</div>
                    <span className="badge badge-green" style={{ marginTop: '4px', fontSize: '0.68rem' }}>
                      {att.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: 800, color: '#fff' }}>
                    {att.score} / {att.totalQuestions || 20}
                  </td>
                  <td>
                    <span
                      style={{
                        fontWeight: 800,
                        color: att.percentage >= 60 ? 'var(--accent-green)' : 'var(--text-negative)',
                      }}
                    >
                      {att.percentage}%
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-green)', fontWeight: 700 }}>
                      <CheckCircle2 size={16} />
                      {att.correctCount}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-negative)', fontWeight: 700 }}>
                      <XCircle size={16} />
                      {att.wrongCount}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${att.percentage >= 60 ? 'badge-green' : 'badge-red'}`}>
                      {att.percentage >= 60 ? 'PASSED' : 'RETRY'}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {att.submittedAt ? new Date(att.submittedAt).toLocaleDateString() : 'Recent'}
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
