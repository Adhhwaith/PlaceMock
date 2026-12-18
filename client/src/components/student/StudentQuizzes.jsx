import React, { useState } from 'react';
import { HelpCircle, Clock, Play, CheckCircle2, Filter, Award } from 'lucide-react';

export default function StudentQuizzes({ quizzes, onStartQuiz }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Aptitude',
    'Technical',
    'Programming',
    'Logical Reasoning',
    'Communication / HR',
  ];

  const filteredQuizzes = quizzes.filter((q) => {
    if (selectedCategory === 'All') return true;
    return q.category === selectedCategory;
  });

  return (
    <div>
      {/* Page Hero */}
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Placement Assessments</span>
            <span className="badge badge-blue">Each Quiz: 20 Questions</span>
          </div>
          <h1 className="page-title">Available Quizzes</h1>
          <p className="page-subtitle">
            Timed 20-question recruitment tests designed to simulate MNC screening exams.
          </p>
        </div>
      </div>

      {/* Category Filter Pills (Spotify Playlist Filter style) */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`role-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
            style={{
              padding: '8px 18px',
              fontSize: '0.82rem',
              backgroundColor: selectedCategory === cat ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
              color: selectedCategory === cat ? '#000' : 'var(--text-subdued)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Quiz Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '22px' }}>
        {filteredQuizzes.map((quiz) => (
          <div
            key={quiz._id}
            className="sp-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="badge badge-green">{quiz.category}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-subdued)', fontSize: '0.78rem' }}>
                  <Clock size={14} color="var(--accent-green)" />
                  <span>{quiz.durationMinutes || 25} Mins</span>
                </div>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                {quiz.title}
              </h3>
              <p style={{ color: 'var(--text-subdued)', fontSize: '0.84rem', lineHeight: '1.5', marginBottom: '18px' }}>
                {quiz.description || '20 questions structured for MCA placement campus selection drives.'}
              </p>
            </div>

            <div>
              {/* Meta details bar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.78rem',
                  color: 'var(--text-subdued)',
                  marginBottom: '16px',
                }}
              >
                <span>Total: <strong>20 Questions</strong></span>
                <span>Pass: <strong>12 / 20 (60%)</strong></span>
                <span>Difficulty: <strong>{quiz.difficulty || 'Medium'}</strong></span>
              </div>

              <button
                className="btn-spotify"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => onStartQuiz(quiz)}
              >
                <Play size={16} fill="#000" />
                Start 20-Question Quiz
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
