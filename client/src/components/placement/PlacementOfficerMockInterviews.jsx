import React from 'react';
import { CheckCircle2, Video, Calendar, Clock, Award, Star, MessageSquare } from 'lucide-react';

export default function PlacementOfficerMockInterviews({
  slots,
  onOpenFeedbackModal,
}) {
  const bookedSlots = slots.filter((s) => s.isBooked);

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Live Interviewer Station</span>
            <span className="badge badge-blue">Conduct & Evaluate</span>
          </div>
          <h1 className="page-title">Conduct Mock Interviews</h1>
          <p className="page-subtitle">
            Review booked candidate resumes, start Google Meet video sessions, and submit 5-metric placement evaluations.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {bookedSlots.map((slot) => (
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
                    {slot.feedbackSubmitted ? 'FEEDBACK PUBLISHED' : 'EVALUATION PENDING'}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginTop: '6px' }}>
                  {slot.title}
                </h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
                  Candidate: <strong style={{ color: '#fff' }}>{slot.bookedByName || 'Adwait Sharma'}</strong> (MCA-2024-042)
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '10px' }}>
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

            {/* Candidate Focus Notes */}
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
                <span style={{ color: 'var(--accent-green)' }}>{slot.studentNotes || 'Preparation for SDE-1 rounds'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
