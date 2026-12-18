import React from 'react';
import { Calendar, PlusCircle, Clock, MapPin, Video, CheckCircle2, XCircle, Users } from 'lucide-react';

export default function PlacementOfficerSlotManagement({
  slots,
  onOpenCreateSlot,
  onUpdateStatus,
}) {
  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Interview Operations</span>
            <span className="badge badge-blue">Timetable & Slot Booking</span>
          </div>
          <h1 className="page-title">Mock Interview Slot Management</h1>
          <p className="page-subtitle">
            Publish interview time windows, review candidate reservations, and schedule comprehensive technical rounds.
          </p>
        </div>

        <button className="btn-spotify" onClick={onOpenCreateSlot}>
          <PlusCircle size={16} /> Create Interview Slot
        </button>
      </div>

      {/* Slots Table */}
      <div className="sp-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
            Published Mock Interview Timetable ({slots.length})
          </h3>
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
              {slots.map((slot) => (
                <tr key={slot._id}>
                  <td>
                    <div style={{ fontWeight: 800, color: '#fff' }}>{slot.title}</div>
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
                  </td>
                  <td>
                    {slot.isBooked ? (
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--accent-green)' }}>
                          {slot.bookedByName || 'Adwait Sharma'}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {slot.studentNotes || 'Requested MERN & Cloud focus'}
                        </div>
                      </div>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Unreserved</span>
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
                      {slot.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {slot.status === 'booked' && (
                        <button
                          className="btn-spotify"
                          style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                          onClick={() => onUpdateStatus(slot._id, 'completed')}
                        >
                          <CheckCircle2 size={13} /> Mark Done
                        </button>
                      )}
                      {slot.status !== 'cancelled' && (
                        <button
                          className="btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '0.72rem', color: 'var(--text-negative)' }}
                          onClick={() => onUpdateStatus(slot._id, 'cancelled')}
                        >
                          <XCircle size={13} /> Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
