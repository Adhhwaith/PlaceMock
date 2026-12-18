import React, { useState } from 'react';
import {
  Database,
  PlusCircle,
  Trash2,
  Edit3,
  CheckCircle2,
  Filter,
  Sparkles,
  Search,
} from 'lucide-react';

export default function FacultyQuestionBank({
  questions,
  onOpenAddModal,
  onDeleteQuestion,
  onApproveQuestion,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Aptitude',
    'Technical',
    'Programming',
    'Logical Reasoning',
    'Communication / HR',
  ];

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const filtered = questions.filter((q) => {
    if (selectedCategory !== 'All' && q.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) return false;
    if (searchQuery && !q.text.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Central Assessment Repository</span>
            <span className="badge badge-blue">{filtered.length} Questions Listed</span>
          </div>
          <h1 className="page-title">Question Bank</h1>
          <p className="page-subtitle">
            Curate and filter placement questions across 5 core recruitment pillars for 20-question quizzes.
          </p>
        </div>

        <button className="btn-spotify" onClick={onOpenAddModal}>
          <PlusCircle size={16} /> Add Question Manually
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div
        className="sp-card"
        style={{
          marginBottom: '24px',
          padding: '16px 20px',
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Category Filter */}
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              Category
            </label>
            <select
              className="sp-select"
              style={{ padding: '6px 12px', fontSize: '0.8rem', width: '180px' }}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              Difficulty
            </label>
            <select
              className="sp-select"
              style={{ padding: '6px 12px', fontSize: '0.8rem', width: '130px' }}
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
            >
              {difficulties.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Search inside question text */}
        <div style={{ minWidth: '260px' }}>
          <label style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
            Filter by Keyword
          </label>
          <input
            type="text"
            className="sp-input"
            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
            placeholder="Search question text..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Questions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {filtered.map((q, idx) => (
          <div
            key={q._id || idx}
            className="sp-card"
            style={{
              padding: '18px 22px',
              borderLeft:
                q.status === 'pending_review'
                  ? '4px solid #f59e0b'
                  : q.isRagGenerated
                  ? '4px solid var(--accent-green)'
                  : '4px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className="badge badge-green">{q.category}</span>
                <span
                  className={`badge ${
                    q.difficulty === 'Hard'
                      ? 'badge-red'
                      : q.difficulty === 'Medium'
                      ? 'badge-yellow'
                      : 'badge-blue'
                  }`}
                >
                  {q.difficulty || 'Medium'}
                </span>
                {q.isRagGenerated && (
                  <span className="badge badge-yellow" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={11} /> RAG Generated
                  </span>
                )}
                {q.status === 'pending_review' && (
                  <span className="badge badge-yellow">Pending Faculty Review</span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {q.status === 'pending_review' && (
                  <button
                    className="btn-spotify"
                    style={{ padding: '4px 12px', fontSize: '0.75rem' }}
                    onClick={() => onApproveQuestion(q._id)}
                  >
                    <CheckCircle2 size={13} /> Approve
                  </button>
                )}
                <button
                  className="icon-btn"
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => onDeleteQuestion(q._id)}
                  title="Delete Question"
                >
                  <Trash2 size={14} color="var(--text-negative)" />
                </button>
              </div>
            </div>

            <h4 style={{ fontSize: '0.98rem', fontWeight: 600, color: '#fff', lineHeight: '1.5', marginBottom: '12px' }}>
              {q.text}
            </h4>

            {/* Options grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px', marginBottom: '10px' }}>
              {(q.options || []).map((opt) => (
                <div
                  key={opt.id}
                  style={{
                    fontSize: '0.8rem',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    background: opt.id === q.correctAnswer ? 'rgba(29, 185, 84, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: opt.id === q.correctAnswer ? '1px solid var(--accent-green)' : '1px solid transparent',
                    color: opt.id === q.correctAnswer ? 'var(--accent-green)' : 'var(--text-subdued)',
                  }}
                >
                  <strong>{opt.id}:</strong> {opt.text}
                </div>
              ))}
            </div>

            {q.explanation && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <strong>Explanation:</strong> {q.explanation}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
