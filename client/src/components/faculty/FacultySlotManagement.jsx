import React from 'react';
import { Calendar, PlusCircle, Clock, MapPin, Video, CheckCircle2, XCircle, Users } from 'lucide-react';

export default function FacultySlotManagement({
  slots,
  onOpenCreateSlot,
  onUpdateStatus,
}) {
  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Faculty Interview Operations</span>
            <span className="badge badge-blue">Timetable & Slot Booking</span>
          </div>
          <h1 className="page-title">Mock Interview Slot Management</h1>
          <p className="page-subtitle">
            Publish your mock interview availability windows, track student reservations, and schedule comprehensive technical & coding rounds.
          </p>
        </div>

        <button className="btn-spotify" onClick={onOpenCreateSlot}>
          <PlusCircle size={16} /> Create Interview Slot
        </button>
      </div>

      {/* Slots Table */}
      <div className="sp-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
              Your Published Mock Interview Timetable ({slots.length})
            </h3>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.8rem', marginTop: '2px' }}>
              Students can reserve open slots directly from their portal
            </p>
          </div>
          <span className="badge badge-blue">
            {slots.filter((s) => s.isBooked).length} Booked / {slots.length} Total
          </span>
        </div>

        <div className="table-responsive">
          <table className="sp-table">
            <thead>
              <tr>
                <th>Interview Scope</th>
                <th>Interview Type</th>
                <th>Date & Schedule</th>
                <th>Venue / Meeting</th>
                <th>Student Reservation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {slots.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '36px', color: 'var(--text-subdued)' }}>
                    No interview slots created yet. Click "Create Interview Slot" above to open slots for students.
                  </td>
                </tr>
              ) : (
                slots.map((slot) => (
                  <tr key={slot._id}>
                    <td>
                      <div style={{ fontWeight: 800, color: '#fff' }}>{slot.title}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Interviewer: {slot.interviewerName || 'Faculty Interviewer'}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-blue">{slot.interviewType}</span>
                    </td>
                    <td>
                      <div style={{ color: '#fff', fontWeight: 600 }}>{slot.date}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)' }}>
                        {slot.startTime} - {slot.endTime}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>{slot.venue}</div>
                      {slot.meetingLink && (
                        <a
                          href={slot.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: '0.72rem', color: 'var(--accent-green)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '3px' }}
                        >
                          <Video size={11} /> Video Link
                        </a>
                      )}
                    </td>
                    <td>
                      {slot.isBooked ? (
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--accent-green)' }}>
                            {slot.bookedByName || 'Student Candidate'}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {slot.studentNotes || 'Candidate booked this slot'}
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Unreserved (Open)</span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          slot.status === 'booked'
                            ? 'badge-yellow'
                            : slot.status === 'completed'
                            ? 'badge-green'
                            : 'badge-blue'
                        }`}
                      >
                        {slot.status ? slot.status.toUpperCase() : 'AVAILABLE'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {slot.status === 'booked' && (
                          <button
                            className="btn-spotify"
                            style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                            onClick={() => onUpdateStatus(slot._id, 'completed')}
                            title="Mark as completed"
                          >
                            <CheckCircle2 size={13} /> Mark Done
                          </button>
                        )}
                        {slot.status !== 'cancelled' && (
                          <button
                            className="btn-secondary"
                            style={{ padding: '4px 10px', fontSize: '0.72rem', color: 'var(--text-negative)' }}
                            onClick={() => onUpdateStatus(slot._id, 'cancelled')}
                            title="Cancel slot"
                          >
                            <XCircle size={13} /> Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
