import React, { useState } from 'react';
import {
  Briefcase,
  PlusCircle,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Trash2,
  Users,
  Search,
  Building,
  GraduationCap,
  Sparkles,
  ExternalLink,
  DollarSign,
  AlertCircle,
  Layers,
  X,
  ChevronDown,
} from 'lucide-react';

const COMPANY_PRESETS = [
  {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    defaultRole: 'Software Engineer - University Graduate (L3)',
    defaultPackage: '₹24 - 32 LPA',
    defaultEligibility: 'CGPA >= 8.0, MCA / B.Tech CSE, No active backlogs',
    defaultLocation: 'Bengaluru / Hyderabad',
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    defaultRole: 'Software Development Engineer (SDE-1)',
    defaultPackage: '₹21 - 26 LPA',
    defaultEligibility: 'CGPA >= 7.5, MCA / B.Tech CSE / IT',
    defaultLocation: 'Hyderabad / Noida',
  },
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    defaultRole: 'Associate Cloud & Systems Engineer',
    defaultPackage: '₹18 - 22 LPA',
    defaultEligibility: 'CGPA >= 7.0, MCA / B.Tech, AWS / Distributed Systems',
    defaultLocation: 'Bengaluru / Chennai',
  },
  {
    name: 'Cisco Systems',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg',
    defaultRole: 'Network Software Engineer / Full Stack Developer',
    defaultPackage: '₹15 - 19 LPA',
    defaultEligibility: 'CGPA >= 7.2, MCA / B.Tech, Networking & C++/Python',
    defaultLocation: 'Bengaluru (Hybrid)',
  },
  {
    name: 'TCS Digital',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg',
    defaultRole: 'Digital Technology Consultant & Full Stack Developer',
    defaultPackage: '₹7.5 - 9.0 LPA',
    defaultEligibility: 'CGPA >= 6.5, All Engineering & MCA Batches',
    defaultLocation: 'Pan-India',
  },
  {
    name: 'Infosys',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg',
    defaultRole: 'Specialist Programmer (Power Programmer)',
    defaultPackage: '₹9.5 - 11 LPA',
    defaultEligibility: 'CGPA >= 7.0, MCA / B.Tech',
    defaultLocation: 'Mysuru / Bengaluru',
  },
  {
    name: 'Oracle',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
    defaultRole: 'Member of Technical Staff (Cloud Engineering)',
    defaultPackage: '₹17 - 23 LPA',
    defaultEligibility: 'CGPA >= 7.5, MCA / B.Tech CSE, Database & Cloud',
    defaultLocation: 'Bengaluru / Hyderabad',
  },
  {
    name: 'Wipro',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg',
    defaultRole: 'Wipro Turbo Full Stack Engineer',
    defaultPackage: '₹6.5 - 8.5 LPA',
    defaultEligibility: 'CGPA >= 6.5, MCA / B.Tech',
    defaultLocation: 'Pune / Hyderabad',
  },
];

export default function PlacementOfficerDrives({
  drives = [],
  onCreateDrive,
  onUpdateDrive,
  onDeleteDrive,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewingApplicantsDrive, setViewingApplicantsDrive] = useState(null);

  // Form State for creating a new drive
  const [formData, setFormData] = useState({
    companyName: '',
    companyLogo: '',
    designation: '',
    packageCtc: '',
    driveDate: '',
    registrationDeadline: '',
    eligibility: '',
    location: '',
    jobType: 'Full Time',
    description: '',
    selectionRounds: 'Online Assessment, Technical Interview, HR Round',
    status: 'REGISTRATIONS_OPEN',
  });

  const handleSelectPreset = (preset) => {
    setFormData((prev) => ({
      ...prev,
      companyName: preset.name,
      companyLogo: preset.logo,
      designation: preset.defaultRole,
      packageCtc: preset.defaultPackage,
      eligibility: preset.defaultEligibility,
      location: preset.defaultLocation,
    }));
  };

  const handleSubmitDrive = async (e) => {
    e.preventDefault();
    if (!formData.companyName.trim() || !formData.designation.trim()) {
      alert('Please provide Company Name and Designation');
      return;
    }

    const payload = {
      ...formData,
      selectionRounds: formData.selectionRounds
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean),
    };

    if (onCreateDrive) {
      await onCreateDrive(payload);
    }

    setShowCreateModal(false);
    // Reset form
    setFormData({
      companyName: '',
      companyLogo: '',
      designation: '',
      packageCtc: '',
      driveDate: '',
      registrationDeadline: '',
      eligibility: '',
      location: '',
      jobType: 'Full Time',
      description: '',
      selectionRounds: 'Online Assessment, Technical Interview, HR Round',
      status: 'REGISTRATIONS_OPEN',
    });
  };

  // Filter drives
  const filteredDrives = drives.filter((drive) => {
    const matchesSearch =
      !searchTerm ||
      drive.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drive.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (drive.location && drive.location.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === 'ALL' || drive.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Aggregate stats
  const totalDrives = drives.length;
  const openDrives = drives.filter((d) => d.status === 'REGISTRATIONS_OPEN').length;
  const totalRegistrations = drives.reduce(
    (acc, d) => acc + (d.registeredStudents?.length || 0),
    0
  );

  return (
    <div>
      {/* Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #162a1d 0%, #151515 70%)',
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
            <span className="badge badge-green">Central Placement Cell</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
              Drive Announcement & Candidate Access
            </span>
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#fff' }}>
            Campus Placement Drives Management
          </h1>
          <p style={{ color: 'var(--text-subdued)', marginTop: '6px', maxWidth: '680px', fontSize: '0.92rem' }}>
            Publish upcoming recruitment drives with verified company logos, job designations, CTC packages, 
            and eligibility requirements. Published drives appear live in the Student Portal for candidate registration.
          </p>
        </div>

        <button
          className="btn-spotify"
          onClick={() => setShowCreateModal(true)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', fontSize: '0.95rem' }}
        >
          <PlusCircle size={18} /> Post Placement Drive
        </button>
      </div>

      {/* KPI Cards */}
      <div className="stat-grid" style={{ marginBottom: '28px' }}>
        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(29, 185, 84, 0.15)', color: '#1db954' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <div className="stat-label">Total Published Drives</div>
            <div className="stat-value">{totalDrives}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              Campus Recruiters
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div className="stat-label">Open For Registration</div>
            <div className="stat-value">{openDrives}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '2px' }}>
              Accepting Applications
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <Users size={24} />
          </div>
          <div>
            <div className="stat-label">Student Applications</div>
            <div className="stat-value">{totalRegistrations}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-subdued)', marginTop: '2px' }}>
              Registered Candidates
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

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['ALL', 'REGISTRATIONS_OPEN', 'UPCOMING', 'IN_PROGRESS', 'CLOSED'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              style={{
                background: statusFilter === st ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
                color: statusFilter === st ? '#000' : 'var(--text-subdued)',
                fontWeight: statusFilter === st ? 700 : 500,
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-pill)',
                padding: '6px 14px',
                fontSize: '0.78rem',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
              }}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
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
            No recruitment drives match your current filter criteria. Post a new drive to notify students!
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '22px' }}>
          {filteredDrives.map((drive) => {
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
                  border: isOpen ? '1px solid rgba(29, 185, 84, 0.3)' : '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  {/* Top Header: Logo + Company Name + Status */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      {/* Company Logo Container */}
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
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
                              e.target.parentElement.innerHTML = `<span style="color:#000;font-weight:900;font-size:1.2rem;">${drive.companyName.charAt(0)}</span>`;
                            }}
                          />
                        ) : (
                          <Building size={28} color="#333" />
                        )}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#fff' }}>
                            {drive.companyName}
                          </h3>
                          <span
                            title="Verified Campus Recruiter"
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
                  </div>

                  {/* Designation & Package Banner */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', lineHeight: 1.35, marginBottom: '6px' }}>
                      {drive.designation}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          background: 'rgba(29, 185, 84, 0.12)',
                          color: 'var(--accent-green)',
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <DollarSign size={13} /> {drive.packageCtc || 'Competitive CTC'}
                      </span>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {drive.jobType || 'Full Time'}
                      </span>
                    </div>
                  </div>

                  {/* Drive Dates & Eligibility */}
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
                        <GraduationCap size={14} color="var(--text-info)" /> Eligibility:
                      </div>
                      <div style={{ fontSize: '0.77rem', lineHeight: 1.4 }}>
                        {drive.eligibility || 'All eligible candidates'}
                      </div>
                    </div>
                  </div>

                  {/* Selection Rounds */}
                  {drive.selectionRounds && drive.selectionRounds.length > 0 && (
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                        EVALUATION PROCESS:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {drive.selectionRounds.map((rnd, i) => (
                          <span
                            key={i}
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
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

                {/* Footer Controls */}
                <div
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <button
                    onClick={() => setViewingApplicantsDrive(drive)}
                    style={{
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      color: '#60a5fa',
                      borderRadius: 'var(--radius-md)',
                      padding: '6px 12px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Users size={14} />
                    {registeredCount} Candidate{registeredCount === 1 ? '' : 's'}
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <select
                      value={drive.status}
                      onChange={(e) => {
                        if (onUpdateDrive) {
                          onUpdateDrive(drive._id, { status: e.target.value });
                        }
                      }}
                      style={{
                        background: 'var(--bg-surface-elevated)',
                        color: '#fff',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        padding: '6px 10px',
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="REGISTRATIONS_OPEN">Open</option>
                      <option value="UPCOMING">Upcoming</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="CLOSED">Closed</option>
                    </select>

                    <button
                      onClick={() => {
                        if (window.confirm(`Permanently delete placement drive for ${drive.companyName}?`)) {
                          if (onDeleteDrive) onDeleteDrive(drive._id);
                        }
                      }}
                      title="Delete Drive Permanently"
                      style={{
                        background: 'rgba(239, 68, 68, 0.12)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: 'var(--text-negative)',
                        borderRadius: 'var(--radius-md)',
                        padding: '6px 10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE PLACEMENT DRIVE MODAL */}
      {showCreateModal && (
        <div className="modal-backdrop" onClick={() => setShowCreateModal(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--accent-green)',
                    color: '#000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Briefcase size={20} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
                    Publish New Placement Drive
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-subdued)' }}>
                    Add company details, verified logo, designation, and drive dates
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-subdued)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Fill Presets */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>
                QUICK-FILL HIRING PARTNER PRESETS:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {COMPANY_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => handleSelectPreset(p)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: formData.companyName === p.name ? 'rgba(29, 185, 84, 0.2)' : 'var(--bg-surface-elevated)',
                      border: formData.companyName === p.name ? '1px solid var(--accent-green)' : '1px solid var(--border-subtle)',
                      color: formData.companyName === p.name ? 'var(--accent-green)' : '#fff',
                      borderRadius: 'var(--radius-pill)',
                      padding: '4px 12px',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={p.logo}
                      alt={p.name}
                      style={{ width: '14px', height: '14px', objectFit: 'contain', background: '#fff', borderRadius: '2px', padding: '1px' }}
                    />
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmitDrive} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label className="input-label">Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google India"
                    className="sp-input"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="input-label">Company Logo Image URL</label>
                  <input
                    type="url"
                    placeholder="https://... logo.svg or png"
                    className="sp-input"
                    value={formData.companyLogo}
                    onChange={(e) => setFormData({ ...formData, companyLogo: e.target.value })}
                  />
                </div>
              </div>

              {formData.companyLogo && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 12px', background: 'var(--bg-surface-elevated)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-subdued)' }}>Logo Preview:</span>
                  <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px' }}>
                    <img src={formData.companyLogo} alt="Preview" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px' }}>
                <div>
                  <label className="input-label">Designation / Role Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Software Development Engineer (SDE-1)"
                    className="sp-input"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  />
                </div>

                <div>
                  <label className="input-label">Package (CTC) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹18 - 24 LPA"
                    className="sp-input"
                    value={formData.packageCtc}
                    onChange={(e) => setFormData({ ...formData, packageCtc: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label className="input-label">Campus Drive Date</label>
                  <input
                    type="date"
                    className="sp-input"
                    value={formData.driveDate}
                    onChange={(e) => setFormData({ ...formData, driveDate: e.target.value })}
                  />
                </div>

                <div>
                  <label className="input-label">Registration Deadline</label>
                  <input
                    type="date"
                    className="sp-input"
                    value={formData.registrationDeadline}
                    onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label className="input-label">Job Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru / Hyderabad / Remote"
                    className="sp-input"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div>
                  <label className="input-label">Job Type</label>
                  <select
                    className="sp-input"
                    value={formData.jobType}
                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Internship + PPO">Internship + PPO</option>
                    <option value="Summer Internship">Summer Internship</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="input-label">Eligibility Criteria</label>
                <input
                  type="text"
                  placeholder="e.g. CGPA >= 7.5, MCA / B.Tech CSE, 0 Active Backlogs"
                  className="sp-input"
                  value={formData.eligibility}
                  onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                />
              </div>

              <div>
                <label className="input-label">Selection Rounds (comma-separated)</label>
                <input
                  type="text"
                  placeholder="Online Test, Technical Round 1, System Design, HR"
                  className="sp-input"
                  value={formData.selectionRounds}
                  onChange={(e) => setFormData({ ...formData, selectionRounds: e.target.value })}
                />
              </div>

              <div>
                <label className="input-label">Job Description & Highlights</label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe key tech stacks, responsibilities, and team culture..."
                  className="sp-input"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-spotify">
                  <CheckCircle2 size={16} /> Publish Placement Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW APPLICANTS MODAL */}
      {viewingApplicantsDrive && (
        <div className="modal-backdrop" onClick={() => setViewingApplicantsDrive(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '500px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 800 }}>
                  Registered Applicants
                </h3>
                <p style={{ color: 'var(--text-subdued)', fontSize: '0.8rem' }}>
                  {viewingApplicantsDrive.companyName} • {viewingApplicantsDrive.designation}
                </p>
              </div>
              <button
                onClick={() => setViewingApplicantsDrive(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-subdued)', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div
                style={{
                  background: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '0.84rem', color: 'var(--text-subdued)' }}>Total Applications:</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                  {viewingApplicantsDrive.registeredStudents?.length || 0}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '260px', overflowY: 'auto' }}>
              {(viewingApplicantsDrive.registeredStudents || []).length === 0 ? (
                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  No students have registered for this drive yet.
                </div>
              ) : (
                viewingApplicantsDrive.registeredStudents.map((studId, i) => (
                  <div
                    key={studId}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      background: 'var(--bg-surface-elevated)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.84rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          background: 'var(--accent-green)',
                          color: '#000',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.75rem',
                        }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: '#fff' }}>
                          Candidate #{studId.replace('usr_student_', '')}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          ID: {studId} • Status: Verified Applicant
                        </div>
                      </div>
                    </div>
                    <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
                      Eligible
                    </span>
                  </div>
                ))
              )}
            </div>

            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button className="btn-secondary" onClick={() => setViewingApplicantsDrive(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
