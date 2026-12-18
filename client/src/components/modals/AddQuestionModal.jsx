import React, { useState } from 'react';
import { X, PlusCircle, CheckCircle2 } from 'lucide-react';

export default function AddQuestionModal({ onClose, onAddQuestion }) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Medium');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('A');
  const [explanation, setExplanation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newQ = {
      text,
      category,
      difficulty,
      options: [
        { id: 'A', text: optA || 'Option A' },
        { id: 'B', text: optB || 'Option B' },
        { id: 'C', text: optC || 'Option C' },
        { id: 'D', text: optD || 'Option D' },
      ],
      correctAnswer,
      explanation,
      isRagGenerated: false,
      status: 'approved', // Manual faculty questions are approved immediately
    };
    onAddQuestion(newQ);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '640px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span className="badge badge-green">Faculty Question Bank</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>Add Question Manually</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="sp-form-group">
            <label className="sp-label">Question Text *</label>
            <textarea
              className="sp-textarea"
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. In React 19, what is the key difference between useMemo and useEffect?"
              required
            ></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label className="sp-label">Category *</label>
              <select className="sp-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Aptitude">Aptitude</option>
                <option value="Technical">Technical</option>
                <option value="Programming">Programming</option>
                <option value="Logical Reasoning">Logical Reasoning</option>
                <option value="Communication / HR">Communication / HR</option>
              </select>
            </div>
            <div>
              <label className="sp-label">Difficulty *</label>
              <select className="sp-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 800, color: 'var(--accent-green)', width: '20px' }}>A:</span>
              <input
                type="text"
                className="sp-input"
                placeholder="Option A description"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 800, color: 'var(--accent-green)', width: '20px' }}>B:</span>
              <input
                type="text"
                className="sp-input"
                placeholder="Option B description"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 800, color: 'var(--accent-green)', width: '20px' }}>C:</span>
              <input
                type="text"
                className="sp-input"
                placeholder="Option C description"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 800, color: 'var(--accent-green)', width: '20px' }}>D:</span>
              <input
                type="text"
                className="sp-input"
                placeholder="Option D description"
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px' }}>
            <div className="sp-form-group">
              <label className="sp-label">Correct Option *</label>
              <select className="sp-select" value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value)}>
                <option value="A">Option A</option>
                <option value="B">Option B</option>
                <option value="C">Option C</option>
                <option value="D">Option D</option>
              </select>
            </div>
            <div className="sp-form-group">
              <label className="sp-label">Explanation / Solution</label>
              <input
                type="text"
                className="sp-input"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Why this answer is correct in placement tests..."
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-spotify">
              <CheckCircle2 size={16} />
              Save to Question Bank
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
