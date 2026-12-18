import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Video, CheckCircle2 } from 'lucide-react';

export default function BookInterviewModal({ slot, onClose, onBookConfirm }) {
  const [studentNotes, setStudentNotes] = useState('');
  const [targetRole, setTargetRole] = useState('Full Stack Software Engineer');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!slot) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onBookConfirm(slot._id, { studentNotes, targetRole });
      setIsSubmitting(false);
      onClose();
    }, 600);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '520px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <span className="badge badge-green">Mock Interview Booking</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>Confirm Interview Slot</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Slot Details Card */}
        <div
          style={{
            background: 'var(--bg-surface-elevated)',
            borderRadius: 'var(--radius-lg)',
            padding: '16px',
            marginBottom: '20px',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '8px' }}>
            {slot.title}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-subdued)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={14} color="var(--accent-green)" />
              <span>Date: <strong>{slot.date}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={14} color="var(--accent-green)" />
              <span>Time: <strong>{slot.startTime} - {slot.endTime}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={14} color="var(--accent-green)" />
              <span>Venue: {slot.venue}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Video size={14} color="var(--accent-green)" />
              <span>Interviewer: <strong>{slot.interviewerName || 'Dr. Ramesh Kulkarni (Faculty Interviewer)'}</strong></span>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit}>
          <div className="sp-form-group">
            <label className="sp-label">Target Role / Company</label>
            <input
              type="text"
              className="sp-input"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. SDE-1 / Google, TCS Digital, Amazon"
              required
            />
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Candidate Notes / Areas to Focus</label>
            <textarea
              className="sp-textarea"
              rows={3}
              value={studentNotes}
              onChange={(e) => setStudentNotes(e.target.value)}
              placeholder="e.g., Focus on React lifecycle, distributed databases, or behavioral STAR responses."
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-spotify" disabled={isSubmitting}>
              <CheckCircle2 size={16} />
              {isSubmitting ? 'Confirming Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
