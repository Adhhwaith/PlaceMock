import React, { useState } from 'react';
import {
  Briefcase,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Building,
  GraduationCap,
  Sparkles,
  Search,
  DollarSign,
  AlertCircle,
  Layers,
  ArrowRight,
  Send,
  XCircle,
  Users,
} from 'lucide-react';

export default function StudentPlacementDrives({
  drives = [],
  user,
  onRegister,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('ALL'); // 'ALL' | 'REGISTERED' | 'OPEN'

  const currentUserId = user?._id || user?.id || 'usr_student_01';

  // Compute metrics
  const totalDrives = drives.length;
  const registeredDrivesCount = drives.filter(
    (d) => d.registeredStudents && d.registeredStudents.includes(currentUserId)
  ).length;

  // Filter logic
  const filteredDrives = drives.filter((drive) => {
    const isRegistered = drive.registeredStudents?.includes(currentUserId);
    const isOpen = drive.status === 'REGISTRATIONS_OPEN';

    const matchesSearch =
      !searchTerm ||
      drive.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drive.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (drive.location && drive.location.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    if (filterMode === 'REGISTERED') return isRegistered;
    if (filterMode === 'OPEN') return isOpen;
    return true;
  });

  return (
    <div>
      {/* Student Drives Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #182e1e 0%, #151515 70%)',
          border: '1px solid rgba(29, 185, 84, 0.25)',
          borderRadius: 'var(--radius-xl)',
          padding: '28px 32px',
          marginBottom: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="badge badge-green">Campus Placement Drive Portal</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
              Official Hiring Announcements
            </span>
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#fff' }}>
            Upcoming Campus Placement Drives 🚀
          </h1>
          <p style={{ color: 'var(--text-subdued)', marginTop: '6px', maxWidth: '640px', fontSize: '0.92rem' }}>
            Explore verified recruitment drives announced by the Central Placement Cell. 
            Check company profiles, designations, eligibility criteria, and apply before the registration deadline.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div
            style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '14px 20px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)' }}>My Applied Drives</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent-green)' }}>
              {registeredDrivesCount}
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '14px 20px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)' }}>Available Drives</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }}>
              {totalDrives}
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div
        className="sp-card"
        style={{
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1', minWidth: '260px' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search by company name, designation, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '0.9rem',
              width: '100%',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setFilterMode('ALL')}
            style={{
              background: filterMode === 'ALL' ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
              color: filterMode === 'ALL' ? '#000' : 'var(--text-subdued)',
              fontWeight: filterMode === 'ALL' ? 700 : 500,
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-pill)',
              padding: '6px 16px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
          >
            All Drives ({totalDrives})
          </button>

          <button
            onClick={() => setFilterMode('OPEN')}
            style={{
              background: filterMode === 'OPEN' ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
              color: filterMode === 'OPEN' ? '#000' : 'var(--text-subdued)',
              fontWeight: filterMode === 'OPEN' ? 700 : 500,
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-pill)',
              padding: '6px 16px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
          >
            Open for Apply
          </button>

          <button
            onClick={() => setFilterMode('REGISTERED')}
            style={{
              background: filterMode === 'REGISTERED' ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
              color: filterMode === 'REGISTERED' ? '#000' : 'var(--text-subdued)',
              fontWeight: filterMode === 'REGISTERED' ? 700 : 500,
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-pill)',
              padding: '6px 16px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
          >
            Applied ({registeredDrivesCount})
          </button>
        </div>
      </div>

      {/* Drives Grid */}
      {filteredDrives.length === 0 ? (
        <div
          className="sp-card"
          style={{
            textAlign: 'center',
            padding: '50px 20px',
            color: 'var(--text-subdued)',
          }}
        >
          <Briefcase size={48} style={{ opacity: 0.3, margin: '0 auto 16px' }} />
          <h3 style={{ color: '#fff', marginBottom: '8px' }}>No Placement Drives Found</h3>
          <p style={{ fontSize: '0.88rem' }}>
            {filterMode === 'REGISTERED'
              ? "You haven't registered for any placement drives yet. Explore open drives above to apply!"
              : 'No upcoming placement drives match your search query.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '22px' }}>
          {filteredDrives.map((drive) => {
            const isRegistered = drive.registeredStudents?.includes(currentUserId);
            const registeredCount = drive.registeredStudents?.length || 0;
            const isOpen = drive.status === 'REGISTRATIONS_OPEN';

            return (
              <div
                key={drive._id}
                className="sp-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '24px',
                  position: 'relative',
                  border: isRegistered
                    ? '1.5px solid var(--accent-green)'
                    : isOpen
                    ? '1px solid rgba(29, 185, 84, 0.25)'
                    : '1px solid var(--border-subtle)',
                  background: isRegistered
                    ? 'linear-gradient(180deg, rgba(29, 185, 84, 0.06) 0%, var(--bg-surface) 100%)'
                    : 'var(--bg-surface)',
                  boxShadow: isRegistered ? '0 8px 24px rgba(29, 185, 84, 0.12)' : 'none',
                }}
              >
                <div>
                  {/* Top Header: Logo + Company Name + Designation */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      {/* Company Logo Container */}
                      <div
                        style={{
                          width: '58px',
                          height: '58px',
                          borderRadius: 'var(--radius-lg)',
                          background: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '8px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                          flexShrink: 0,
                          overflow: 'hidden',
                        }}
                      >
                        {drive.companyLogo ? (
                          <img
                            src={drive.companyLogo}
                            alt={`${drive.companyName} logo`}
                            style={{
                              maxWidth: '100%',
                              maxHeight: '100%',
                              objectFit: 'contain',
                            }}
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `<span style="color:#000;font-weight:900;font-size:1.3rem;">${drive.companyName.charAt(0)}</span>`;
                            }}
                          />
                        ) : (
                          <Building size={28} color="#333" />
                        )}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                            {drive.companyName}
                          </h3>
                          <span
                            title="Verified Campus Hiring Partner"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '18px',
                              height: '18px',
                              borderRadius: '50%',
                              background: 'var(--accent-green)',
                              color: '#000',
                              fontSize: '11px',
                              fontWeight: 900,
                            }}
                          >
                            ✓
                          </span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-subdued)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={12} /> {drive.location || 'Multiple Locations'}
                        </div>
                      </div>
                    </div>

                    {isRegistered ? (
                      <span className="badge badge-green" style={{ fontSize: '0.74rem', padding: '4px 10px' }}>
                        ✓ Applied
                      </span>
                    ) : (
                      <span
                        className={`badge ${
                          isOpen
                            ? 'badge-green'
                            : drive.status === 'UPCOMING'
                            ? 'badge-blue'
                            : 'badge-yellow'
                        }`}
                        style={{ fontSize: '0.72rem', textTransform: 'capitalize' }}
                      >
                        {drive.status.replace('_', ' ').toLowerCase()}
                      </span>
                    )}
                  </div>

                  {/* Designation & Package Badge */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#fff', lineHeight: 1.35, marginBottom: '8px' }}>
                      {drive.designation}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          background: 'rgba(29, 185, 84, 0.15)',
                          color: 'var(--accent-green)',
                          padding: '4px 12px',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: '0.88rem',
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <DollarSign size={14} /> {drive.packageCtc || 'Competitive CTC'}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-subdued)' }}>
                        {drive.jobType || 'Full Time'}
                      </span>
                    </div>
                  </div>

                  {/* Details Card */}
                  <div
                    style={{
                      background: 'var(--bg-surface-elevated)',
                      borderRadius: 'var(--radius-md)',
                      padding: '12px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      fontSize: '0.82rem',
                      marginBottom: '16px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-subdued)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Calendar size={14} color="var(--accent-green)" /> Drive Date:
                      </span>
                      <strong style={{ color: '#fff' }}>{drive.driveDate || 'To be announced'}</strong>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-subdued)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={14} color="var(--text-warning)" /> Reg. Deadline:
                      </span>
                      <span style={{ color: 'var(--text-warning)', fontWeight: 600 }}>
                        {drive.registrationDeadline || 'Rolling'}
                      </span>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '6px', color: 'var(--text-subdued)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px', color: '#fff', fontWeight: 600 }}>
                        <GraduationCap size={14} color="var(--text-info)" /> Eligibility Criteria:
                      </div>
                      <div style={{ fontSize: '0.78rem', lineHeight: 1.4 }}>
                        {drive.eligibility || 'Check Placement Cell guidelines'}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  {drive.description && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-subdued)', lineHeight: 1.45, marginBottom: '14px' }}>
                      {drive.description}
                    </p>
                  )}

                  {/* Selection Process Rounds */}
                  {drive.selectionRounds && drive.selectionRounds.length > 0 && (
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                        EVALUATION PROCESS:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {drive.selectionRounds.map((rnd, i) => (
                          <span
                            key={i}
                            style={{
                              background: 'rgba(255, 255, 255, 0.04)',
                              border: '1px solid var(--border-subtle)',
                              padding: '2px 8px',
                              borderRadius: 'var(--radius-sm)',
                              fontSize: '0.72rem',
                              color: 'var(--text-subdued)',
                            }}
                          >
                            {i + 1}. {rnd}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer / Action Registration Bar */}
                <div
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <Users size={14} />
                    <span>
                      <strong style={{ color: '#fff' }}>{registeredCount}</strong> student{registeredCount === 1 ? '' : 's'} registered
                    </span>
                  </div>

                  {isRegistered ? (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => onRegister && onRegister(drive._id)}
                        className="btn-secondary"
                        style={{
                          fontSize: '0.78rem',
                          padding: '6px 14px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--text-subdued)',
                        }}
                      >
                        <XCircle size={14} /> Withdraw
                      </button>
                      <button
                        disabled
                        style={{
                          background: 'rgba(29, 185, 84, 0.2)',
                          color: 'var(--accent-green)',
                          border: '1px solid var(--accent-green)',
                          borderRadius: 'var(--radius-pill)',
                          padding: '6px 16px',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <CheckCircle2 size={16} /> Registered
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onRegister && onRegister(drive._id)}
                      className="btn-spotify"
                      style={{
                        padding: '8px 18px',
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Send size={15} /> Apply / Register
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
