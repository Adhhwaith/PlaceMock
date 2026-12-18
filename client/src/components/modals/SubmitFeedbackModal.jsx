import React, { useState } from 'react';
import { X, Award, CheckCircle2, Star } from 'lucide-react';

export default function SubmitFeedbackModal({ slot, onClose, onSubmitFeedback }) {
  const [technicalScore, setTechnicalScore] = useState(85);
  const [communicationScore, setCommunicationScore] = useState(80);
  const [confidenceScore, setConfidenceScore] = useState(85);
  const [problemSolvingScore, setProblemSolvingScore] = useState(80);
  const [strengths, setStrengths] = useState('');
  const [areasForImprovement, setAreasForImprovement] = useState('');
  const [comments, setComments] = useState('');
  const [recommendation, setRecommendation] = useState('Exceptional / Ready for Day-1 Placement');

  // Calculate overall score automatically or allow override
  const overallScore = Math.round(
    (Number(technicalScore) + Number(communicationScore) + Number(confidenceScore) + Number(problemSolvingScore)) / 4
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const feedbackData = {
      interviewSlotId: slot?._id,
      studentId: slot?.bookedBy || 'usr_student_01',
      studentName: slot?.bookedByName || 'Adwait Sharma',
      technicalScore: Number(technicalScore),
      communicationScore: Number(communicationScore),
      confidenceScore: Number(confidenceScore),
      problemSolvingScore: Number(problemSolvingScore),
      overallScore: Number(overallScore),
      strengths,
      areasForImprovement,
      comments,
      recommendation,
      interviewType: slot?.interviewType || 'Technical Mock',
      date: slot?.date || new Date().toISOString().split('T')[0],
      facultyId: slot?.facultyId || 'usr_faculty_01',
      interviewerName: slot?.interviewerName || 'Dr. Ramesh Kulkarni (Faculty Interviewer)',
    };
    onSubmitFeedback(feedbackData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '640px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span className="badge badge-green">Faculty Interviewer Evaluation</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>
              Mock Interview Evaluation & Feedback
            </h2>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
              Candidate: <strong>{slot?.bookedByName || 'Adwait Sharma'}</strong> • {slot?.interviewType || 'Technical Mock'}
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* 4 Core Specific Metrics + Overall Live Score */}
          <div
            style={{
              background: 'var(--bg-surface-elevated)',
              borderRadius: 'var(--radius-lg)',
              padding: '18px',
              marginBottom: '20px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-subdued)' }}>
                Performance Metrics (0 - 100)
              </span>
              <div
                style={{
                  background: 'var(--accent-green)',
                  color: '#000',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-pill)',
                }}
              >
                Overall Score: {overallScore} / 100
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="sp-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>1. Technical Knowledge</span>
                  <strong style={{ color: 'var(--accent-green)' }}>{technicalScore}</strong>
                </label>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={technicalScore}
                  onChange={(e) => setTechnicalScore(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--accent-green)' }}
                />
              </div>

              <div>
                <label className="sp-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>2. Communication</span>
                  <strong style={{ color: 'var(--accent-green)' }}>{communicationScore}</strong>
                </label>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={communicationScore}
                  onChange={(e) => setCommunicationScore(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--accent-green)' }}
                />
              </div>

              <div>
                <label className="sp-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>3. Confidence</span>
                  <strong style={{ color: 'var(--accent-green)' }}>{confidenceScore}</strong>
                </label>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={confidenceScore}
                  onChange={(e) => setConfidenceScore(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--accent-green)' }}
                />
              </div>

              <div>
                <label className="sp-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>4. Problem Solving</span>
                  <strong style={{ color: 'var(--accent-green)' }}>{problemSolvingScore}</strong>
                </label>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={problemSolvingScore}
                  onChange={(e) => setProblemSolvingScore(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--accent-green)' }}
                />
              </div>
            </div>
          </div>

          {/* Qualitative Inputs */}
          <div className="sp-form-group">
            <label className="sp-label">Key Strengths Demonstrated</label>
            <input
              type="text"
              className="sp-input"
              value={strengths}
              onChange={(e) => setStrengths(e.target.value)}
              placeholder="e.g., Clean architecture reasoning, deep Node.js event loop knowledge, structured STAR examples."
            />
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Areas for Improvement</label>
            <input
              type="text"
              className="sp-input"
              value={areasForImprovement}
              onChange={(e) => setAreasForImprovement(e.target.value)}
              placeholder="e.g., Draw system components upfront before diving into code; speak louder on remote calls."
            />
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Officer Comments & Final Verdict *</label>
            <textarea
              className="sp-textarea"
              rows={3}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Provide constructive, actionable placement feedback that the student can review in their dashboard..."
              required
            ></textarea>
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Placement Readiness Recommendation</label>
            <select
              className="sp-select"
              value={recommendation}
              onChange={(e) => setRecommendation(e.target.value)}
            >
              <option value="Exceptional / Ready for Day-1 Placement">Exceptional / Ready for Day-1 Placement</option>
              <option value="Good / Minor Refinements Needed">Good / Minor Refinements Needed</option>
              <option value="Needs More Preparation">Needs More Preparation</option>
              <option value="Retake Mock Recommended">Retake Mock Recommended</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-spotify">
              <CheckCircle2 size={16} />
              Submit & Publish to Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
