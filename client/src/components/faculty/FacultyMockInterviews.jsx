import React, { useState } from 'react';
import { CheckCircle2, Video, Calendar, Clock, Award, Star, MessageSquare, User, Filter } from 'lucide-react';

export default function FacultyMockInterviews({
  slots,
  onOpenFeedbackModal,
}) {
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'pending' | 'completed'

  const bookedSlots = (slots || []).filter((s) => s.isBooked);
  const filteredSlots = bookedSlots.filter((slot) => {
    if (filterMode === 'pending') return !slot.feedbackSubmitted;
    if (filterMode === 'completed') return slot.feedbackSubmitted;
    return true;
  });

  const pendingCount = bookedSlots.filter((s) => !s.feedbackSubmitted).length;
  const completedCount = bookedSlots.filter((s) => s.feedbackSubmitted).length;

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Faculty Interviewer Station</span>
            <span className="badge badge-blue">Conduct & Evaluate</span>
          </div>
          <h1 className="page-title">Conduct Mock Interviews</h1>
          <p className="page-subtitle">
            Conduct live mock interviews with MCA candidates, review their focus requirements, launch video sessions, and submit 5-metric performance feedback rubrics.
          </p>
        </div>

        {/* Quick Filter Badges */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className={filterMode === 'all' ? 'btn-spotify' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.8rem' }}
            onClick={() => setFilterMode('all')}
          >
            All Booked ({bookedSlots.length})
          </button>
          <button
            className={filterMode === 'pending' ? 'btn-spotify' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.8rem' }}
            onClick={() => setFilterMode('pending')}
          >
            Pending Evaluation ({pendingCount})
          </button>
          <button
            className={filterMode === 'completed' ? 'btn-spotify' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '0.8rem' }}
            onClick={() => setFilterMode('completed')}
          >
            Completed ({completedCount})
          </button>
        </div>
      </div>

      {filteredSlots.length === 0 ? (
        <div className="sp-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <Award size={44} color="var(--accent-green)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
            {bookedSlots.length === 0
              ? 'No Student Reservations Yet'
              : 'No Mock Interviews Match Filter'}
          </h3>
          <p style={{ color: 'var(--text-subdued)', fontSize: '0.88rem', marginTop: '6px', maxWidth: '520px', margin: '6px auto 0' }}>
            {bookedSlots.length === 0
              ? 'Once students book your published interview slots, their session details and Google Meet video links will appear here ready for evaluation.'
              : 'Try switching filters to view other candidate interview sessions.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredSlots.map((slot) => (
            <div
              key={slot._id}
              className="sp-card"
              style={{
                borderLeft: slot.feedbackSubmitted ? '4px solid var(--accent-green)' : '4px solid #f59e0b',
                background: '#191919',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="badge badge-blue">{slot.interviewType}</span>
                    <span className={`badge ${slot.feedbackSubmitted ? 'badge-green' : 'badge-yellow'}`}>
                      {slot.feedbackSubmitted ? 'FEEDBACK SUBMITTED' : 'EVALUATION PENDING'}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginTop: '6px' }}>
                    {slot.title}
                  </h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-subdued)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <User size={14} color="var(--accent-green)" />
                    Candidate: <strong style={{ color: '#fff' }}>{slot.bookedByName || 'Adwait Sharma'}</strong>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  {slot.meetingLink && (
                    <a
                      href={slot.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                      style={{ textDecoration: 'none', padding: '9px 18px', fontSize: '0.82rem' }}
                    >
                      <Video size={16} color="var(--accent-green)" /> Launch Video Room
                    </a>
                  )}
                  <button
                    className="btn-spotify"
                    style={{ padding: '9px 20px', fontSize: '0.82rem' }}
                    onClick={() => onOpenFeedbackModal(slot)}
                  >
                    <Award size={16} />
                    {slot.feedbackSubmitted ? 'Update Evaluation' : 'Evaluate & Submit Feedback'}
                  </button>
                </div>
              </div>

              {/* Candidate Focus Notes & Details */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '12px',
                  padding: '14px 18px',
                  background: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  color: 'var(--text-subdued)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Date & Time: </span>
                  <strong style={{ color: '#fff' }}>{slot.date} at {slot.startTime}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Venue / Link: </span>
                  <strong style={{ color: '#fff' }}>{slot.venue}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Candidate Focus Note: </span>
                  <span style={{ color: 'var(--accent-green)' }}>{slot.studentNotes || 'Preparation for SDE-1 / MCA Placement rounds'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
