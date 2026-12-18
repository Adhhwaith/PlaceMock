import React from 'react';
import { Calendar, Clock, MapPin, Video, CheckCircle2, UserCheck, Shield } from 'lucide-react';

export default function StudentMockInterviews({ slots, onOpenBookModal, user }) {
  const myBookedSlots = slots.filter(
    (s) =>
      s.isBooked &&
      (s.bookedBy === user?._id ||
        s.bookedByName === user?.name ||
        (!user?._id && s.bookedBy === 'usr_student_01'))
  );
  const availableSlots = slots.filter((s) => !s.isBooked);

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Interviewer: Faculty Interviewer</span>
            <span className="badge badge-blue">One-on-One Evaluation</span>
          </div>
          <h1 className="page-title">Mock Interviews</h1>
          <p className="page-subtitle">
            Book slots with Faculty Interviewers to undergo real-time technical and HR evaluations with customized feedback.
          </p>
        </div>
      </div>

      {/* Booked Interviews Section */}
      <div style={{ marginBottom: '36px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>
          My Scheduled Mock Interviews ({myBookedSlots.length})
        </h2>

        {myBookedSlots.length === 0 ? (
          <div className="sp-card" style={{ textAlign: 'center', padding: '36px' }}>
            <Calendar size={36} color="var(--accent-green)" style={{ margin: '0 auto 12px' }} />
            <div style={{ fontWeight: 700, color: '#fff' }}>No Active Mock Interviews Booked</div>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.85rem', marginTop: '4px' }}>
              Select an available slot below to secure your mock interview session.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {myBookedSlots.map((slot) => (
              <div
                key={slot._id}
                className="sp-card"
                style={{
                  borderLeft: '4px solid var(--accent-green)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge badge-green">BOOKED & CONFIRMED</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--accent-green)', fontWeight: 700 }}>
                    {slot.interviewType}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>
                  {slot.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-subdued)', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={15} color="var(--accent-green)" />
                    <span>Date: <strong>{slot.date}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={15} color="var(--accent-green)" />
                    <span>Timing: <strong>{slot.startTime} - {slot.endTime}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Shield size={15} color="var(--accent-green)" />
                    <span>Interviewer: <strong>{slot.interviewerName || 'Dr. Ramesh Kulkarni (Faculty Interviewer)'}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={15} color="var(--accent-green)" />
                    <span>Venue: {slot.venue}</span>
                  </div>
                </div>

                {slot.meetingLink && (
                  <a
                    href={slot.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-spotify"
                    style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}
                  >
                    <Video size={16} fill="#000" />
                    Join Video Conference
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Slots Section */}
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>
          Available Slots Opened by Faculty ({availableSlots.length})
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {availableSlots.map((slot) => (
            <div key={slot._id} className="sp-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span className="badge badge-blue">{slot.interviewType}</span>
                  <span className="badge badge-green">OPEN</span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>
                  {slot.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-subdued)', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={14} color="var(--accent-green)" />
                    <span>{slot.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={14} color="var(--accent-green)" />
                    <span>{slot.startTime} - {slot.endTime}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={14} color="var(--accent-green)" />
                    <span>{slot.venue}</span>
                  </div>
                </div>
              </div>

              <button
                className="btn-spotify"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => onOpenBookModal(slot)}
              >
                <Calendar size={16} />
                Book This Slot
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
