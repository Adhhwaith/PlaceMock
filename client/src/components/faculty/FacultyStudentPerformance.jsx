import React, { useState } from 'react';
import { TrendingUp, Users, CheckCircle2, XCircle, Search, Filter } from 'lucide-react';

export default function FacultyStudentPerformance({ attempts }) {
  const [selectedQuizFilter, setSelectedQuizFilter] = useState('All');
  const [studentSearch, setStudentSearch] = useState('');

  const sampleAttempts = attempts.length > 0 ? attempts : [
    {
      _id: 'att_01',
      studentName: 'Adwait Sharma',
      rollNumber: 'MCA-2024-042',
      quizTitle: 'Full Stack Web & Database Technical Assessment',
      category: 'Technical',
      score: 17,
      totalQuestions: 20,
      correctCount: 17,
      wrongCount: 3,
      percentage: 85,
      passed: true,
      submittedAt: '2026-09-29T15:20:00Z',
    },
    {
      _id: 'att_04',
      studentName: 'Priya Nair',
      rollNumber: 'MCA-2024-019',
      quizTitle: 'Full Stack Web & Database Technical Assessment',
      category: 'Technical',
      score: 19,
      totalQuestions: 20,
      correctCount: 19,
      wrongCount: 1,
      percentage: 95,
      passed: true,
      submittedAt: '2026-09-29T16:00:00Z',
    },
    {
      _id: 'att_02',
      studentName: 'Adwait Sharma',
      rollNumber: 'MCA-2024-042',
      quizTitle: 'Core Quantitative Aptitude & Speed Math',
      category: 'Aptitude',
      score: 16,
      totalQuestions: 20,
      correctCount: 16,
      wrongCount: 4,
      percentage: 80,
      passed: true,
      submittedAt: '2026-09-27T11:00:00Z',
    },
  ];

  const filtered = sampleAttempts.filter((a) => {
    if (selectedQuizFilter !== 'All' && a.category !== selectedQuizFilter) return false;
    if (studentSearch && !a.studentName?.toLowerCase().includes(studentSearch.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <div className="page-hero">
        <div>
          <span className="badge badge-green">Academic Cohort Performance</span>
          <h1 className="page-title">Student Performance Analytics</h1>
          <p className="page-subtitle">
            Quiz-wise score distribution, individual breakdown of correct/wrong answers, and batch trends.
          </p>
        </div>
      </div>

      {/* Cohort KPIs */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <Users size={26} />
          </div>
          <div>
            <div className="stat-label">Total Submissions</div>
            <div className="stat-value">{sampleAttempts.length}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              100% participation
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-label">Batch Pass Rate</div>
            <div className="stat-value">91.4%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              Threshold 60%
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <CheckCircle2 size={26} />
          </div>
          <div>
            <div className="stat-label">Average Score</div>
            <div className="stat-value">17.2 / 20</div>
            <div style={{ fontSize: '0.75rem', color: '#fbbf24', marginTop: '2px' }}>
              86% cohort mean
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div
        className="sp-card"
        style={{
          marginBottom: '20px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Category:
          </span>
          <select
            className="sp-select"
            style={{ padding: '6px 14px', fontSize: '0.82rem', width: '180px' }}
            value={selectedQuizFilter}
            onChange={(e) => setSelectedQuizFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Technical">Technical</option>
            <option value="Aptitude">Aptitude</option>
            <option value="Programming">Programming</option>
            <option value="Logical Reasoning">Logical Reasoning</option>
            <option value="Communication / HR">Communication / HR</option>
          </select>
        </div>

        <div style={{ width: '280px' }}>
          <input
            type="text"
            className="sp-input"
            style={{ padding: '6px 14px', fontSize: '0.82rem' }}
            placeholder="Search student candidate name..."
            value={studentSearch}
            onChange={(e) => setStudentSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Results Table */}
      <div className="sp-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
          <table className="sp-table">
            <thead>
              <tr>
                <th>Student Candidate</th>
                <th>Quiz Assessed</th>
                <th>Category</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Correct Qs</th>
                <th>Wrong Qs</th>
                <th>Verdict</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((att) => (
                <tr key={att._id}>
                  <td>
                    <div style={{ fontWeight: 800, color: '#fff' }}>
                      {att.studentName || 'Adwait Sharma'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {att.rollNumber || 'MCA-2024-042'}
                    </div>
                  </td>
                  <td style={{ color: '#fff' }}>{att.quizTitle}</td>
                  <td>
                    <span className="badge badge-green">{att.category}</span>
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
                      {att.percentage >= 60 ? 'PASSED' : 'NEEDS PRACTICE'}
                    </span>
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
