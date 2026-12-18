import React, { useState } from 'react';
import { Trophy, Award, Medal, Star } from 'lucide-react';

export default function StudentLeaderboard({ leaderboardData }) {
  const [boardType, setBoardType] = useState('quiz'); // 'quiz' or 'interview'

  const quizRankings = leaderboardData?.quizLeaderboard || [
    { rank: 1, name: 'Priya Nair', rollNumber: 'MCA-2024-019', score: '96%', quizzesTaken: 8, badge: 'Gold Scholar' },
    { rank: 2, name: 'Adwait Sharma', rollNumber: 'MCA-2024-042', score: '92%', quizzesTaken: 7, badge: 'Silver Scholar' },
    { rank: 3, name: 'Rohan Deshmukh', rollNumber: 'MCA-2024-031', score: '89%', quizzesTaken: 6, badge: 'Bronze Scholar' },
    { rank: 4, name: 'Ananya Iyer', rollNumber: 'MCA-2024-008', score: '87%', quizzesTaken: 7, badge: 'Top 5%' },
    { rank: 5, name: 'Karthik Raja', rollNumber: 'MCA-2024-055', score: '85%', quizzesTaken: 5, badge: 'Top 10%' },
  ];

  const interviewRankings = leaderboardData?.interviewLeaderboard || [
    { rank: 1, name: 'Adwait Sharma', rollNumber: 'MCA-2024-042', score: '87/100', rating: 'Day-1 Ready', interviewer: 'Prof. Vikram Malhotra' },
    { rank: 2, name: 'Priya Nair', rollNumber: 'MCA-2024-019', score: '86/100', rating: 'Day-1 Ready', interviewer: 'Prof. Vikram Malhotra' },
    { rank: 3, name: 'Siddharth Rao', rollNumber: 'MCA-2024-012', score: '82/100', rating: 'Good', interviewer: 'Prof. Vikram Malhotra' },
    { rank: 4, name: 'Meera Menon', rollNumber: 'MCA-2024-027', score: '80/100', rating: 'Good', interviewer: 'Prof. Vikram Malhotra' },
  ];

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Campus Placement Standings</span>
          </div>
          <h1 className="page-title">Placement Leaderboards</h1>
          <p className="page-subtitle">
            Celebrate top student performances in timed 20-question assessments and mock interview readiness.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button
          className={`btn-spotify ${boardType !== 'quiz' ? 'btn-secondary' : ''}`}
          onClick={() => setBoardType('quiz')}
          style={{ background: boardType === 'quiz' ? 'var(--accent-green)' : 'var(--bg-surface-elevated)' }}
        >
          <Trophy size={16} /> Quiz Assessment Leaderboard
        </button>
        <button
          className={`btn-spotify ${boardType !== 'interview' ? 'btn-secondary' : ''}`}
          onClick={() => setBoardType('interview')}
          style={{ background: boardType === 'interview' ? 'var(--accent-green)' : 'var(--bg-surface-elevated)' }}
        >
          <Award size={16} /> Mock Interview Leaderboard
        </button>
      </div>

      {/* Table */}
      <div className="sp-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
            {boardType === 'quiz' ? 'Top Quiz Performers (Batch 2026)' : 'Top Mock Interview Candidates'}
          </h3>
        </div>

        <div className="table-responsive">
          <table className="sp-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Candidate</th>
                <th>Roll Number</th>
                <th>Score</th>
                <th>{boardType === 'quiz' ? 'Quizzes Completed' : 'Evaluator Verdict'}</th>
                <th>Honors</th>
              </tr>
            </thead>
            <tbody>
              {(boardType === 'quiz' ? quizRankings : interviewRankings).map((item) => (
                <tr
                  key={item.rank}
                  style={{
                    backgroundColor: item.name.includes('Adwait') ? 'rgba(29, 185, 84, 0.08)' : 'transparent',
                  }}
                >
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {item.rank === 1 && <span style={{ color: '#fbbf24', fontWeight: 900 }}>🥇 #1</span>}
                      {item.rank === 2 && <span style={{ color: '#94a3b8', fontWeight: 900 }}>🥈 #2</span>}
                      {item.rank === 3 && <span style={{ color: '#d97706', fontWeight: 900 }}>🥉 #3</span>}
                      {item.rank > 3 && <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>#{item.rank}</span>}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 800, color: '#fff' }}>
                      {item.name} {item.name.includes('Adwait') && <span className="badge badge-green">You</span>}
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-subdued)' }}>{item.rollNumber}</td>
                  <td style={{ fontWeight: 800, color: 'var(--accent-green)', fontSize: '1rem' }}>
                    {item.score}
                  </td>
                  <td>
                    {boardType === 'quiz' ? (
                      <span>{item.quizzesTaken} Quizzes</span>
                    ) : (
                      <span className="badge badge-blue">{item.rating}</span>
                    )}
                  </td>
                  <td>
                    <span className="badge badge-yellow">
                      {item.badge || 'Recruiter Recommended'}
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
