import React, { useState } from 'react';
import { X, Calendar, PlusCircle, CheckCircle2 } from 'lucide-react';

export default function CreateSlotModal({ onClose, onCreateSlot }) {
  const [title, setTitle] = useState('Full Stack & Cloud Architecture Mock');
  const [interviewType, setInterviewType] = useState('Technical Mock');
  const [date, setDate] = useState('2026-10-15');
  const [startTime, setStartTime] = useState('10:00 AM');
  const [endTime, setEndTime] = useState('10:45 AM');
  const [venue, setVenue] = useState('Faculty Cabin 2 / Google Meet');
  const [meetingLink, setMeetingLink] = useState('https://meet.google.com/pmk-slot-online');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateSlot({
      title,
      interviewType,
      date,
      startTime,
      endTime,
      venue,
      meetingLink,
      status: 'available',
      isBooked: false,
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '560px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span className="badge badge-green">Faculty Interview Scheduler</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>Create Mock Interview Slot</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="sp-form-group">
            <label className="sp-label">Interview Title / Objective *</label>
            <input
              type="text"
              className="sp-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Day-1 Technical Mock or HR Behavioral Evaluation"
              required
            />
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Interview Type *</label>
            <select
              className="sp-select"
              value={interviewType}
              onChange={(e) => setInterviewType(e.target.value)}
            >
              <option value="Technical Mock">Technical Mock</option>
              <option value="HR Mock">HR Mock</option>
              <option value="Aptitude & Technical Combined">Aptitude & Technical Combined</option>
              <option value="System Design Mock">System Design Mock</option>
              <option value="Comprehensive Placement Mock">Comprehensive Placement Mock</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div className="sp-form-group">
              <label className="sp-label">Date *</label>
              <input
                type="date"
                className="sp-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="sp-form-group">
              <label className="sp-label">Start Time *</label>
              <input
                type="text"
                className="sp-input"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                placeholder="10:00 AM"
                required
              />
            </div>
            <div className="sp-form-group">
              <label className="sp-label">End Time *</label>
              <input
                type="text"
                className="sp-input"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                placeholder="10:45 AM"
                required
              />
            </div>
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Venue / Mode</label>
            <input
              type="text"
              className="sp-input"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            />
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Online Video Meeting Link</label>
            <input
              type="text"
              className="sp-input"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-spotify">
              <CheckCircle2 size={16} />
              Publish Slot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
