import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Shield,
  Search,
  Trash2,
  AlertTriangle,
  X,
  CheckCircle2,
} from 'lucide-react';

export default function PlacementOfficerUserManagement({
  users,
  currentUser,
  onToggleStatus,
  onAddUser,
  onDeleteUser,
}) {
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteNotice, setDeleteNotice] = useState(null);

  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    role: 'STUDENT',
    department: 'Master of Computer Applications',
    rollNumber: '',
    phone: '',
  });

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      return (
        (u.name && u.name.toLowerCase().includes(s)) ||
        (u.email && u.email.toLowerCase().includes(s)) ||
        (u.rollNumber && u.rollNumber.toLowerCase().includes(s))
      );
    }
    return true;
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    onAddUser(newUserData);
    setShowAddModal(false);
    setNewUserData({
      name: '',
      email: '',
      role: 'STUDENT',
      department: 'Master of Computer Applications',
      rollNumber: '',
      phone: '',
    });
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    try {
      const deletedName = userToDelete.name;
      if (onDeleteUser) {
        await onDeleteUser(userToDelete._id);
      }
      setDeleteNotice(`User "${deletedName}" has been permanently deleted from the database.`);
      setTimeout(() => setDeleteNotice(null), 4500);
    } catch (err) {
      console.error('Failed to delete user:', err);
    } finally {
      setIsDeleting(false);
      setUserToDelete(null);
    }
  };

  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Administrative Authority</span>
            <span className="badge badge-blue">Directory Control</span>
          </div>
          <h1 className="page-title">User & Role Management</h1>
          <p className="page-subtitle">
            Super user console to view students and faculty, provision new accounts, toggle account access, and permanently delete users from the database.
          </p>
        </div>

        <button className="btn-spotify" onClick={() => setShowAddModal(true)}>
          <UserPlus size={16} /> Add New User
        </button>
      </div>

      {/* Delete Feedback Notification Toast */}
      {deleteNotice && (
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            color: '#fca5a5',
            padding: '12px 18px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trash2 size={16} color="#ef4444" />
            <span>{deleteNotice}</span>
          </div>
          <button
            onClick={() => setDeleteNotice(null)}
            style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer' }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Role Filter Tabs & Search Bar */}
      <div
        className="sp-card"
        style={{
          marginBottom: '24px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['ALL', 'STUDENT', 'FACULTY', 'PLACEMENT_OFFICER'].map((r) => (
            <button
              key={r}
              className={`role-pill-btn ${roleFilter === r ? 'active' : ''}`}
              onClick={() => setRoleFilter(r)}
              style={{
                padding: '7px 16px',
                fontSize: '0.78rem',
                backgroundColor: roleFilter === r ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
                color: roleFilter === r ? '#000' : 'var(--text-subdued)',
              }}
            >
              {r === 'ALL'
                ? `All Directory (${users.length})`
                : r === 'STUDENT'
                ? `Students (${users.filter((u) => u.role === 'STUDENT').length})`
                : r === 'FACULTY'
                ? `Faculty (${users.filter((u) => u.role === 'FACULTY').length})`
                : `Placement Officers (${users.filter((u) => u.role === 'PLACEMENT_OFFICER').length})`}
            </button>
          ))}
        </div>

        <div style={{ width: '280px' }}>
          <input
            type="text"
            className="sp-input"
            style={{ padding: '7px 14px', fontSize: '0.82rem' }}
            placeholder="Search by name, email, roll..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* User Directory Table */}
      <div className="sp-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
          <table className="sp-table">
            <thead>
              <tr>
                <th>User Details</th>
                <th>Role</th>
                <th>Institutional ID / Roll</th>
                <th>Department</th>
                <th>Account Status</th>
                <th style={{ textAlign: 'right', paddingRight: '24px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '36px', color: 'var(--text-subdued)' }}>
                    No users matching criteria.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isCurrentActiveUser =
                    currentUser &&
                    (currentUser._id === user._id ||
                      (currentUser.email && currentUser.email.toLowerCase() === user.email.toLowerCase()));

                  return (
                    <tr key={user._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <img
                            src={
                              user.avatar ||
                              (user.role === 'STUDENT'
                                ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'
                                : user.role === 'FACULTY'
                                ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80'
                                : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80')
                            }
                            alt="Avatar"
                            style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span>{user.name}</span>
                              {isCurrentActiveUser && (
                                <span className="badge badge-green" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                                  YOU
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            user.role === 'STUDENT'
                              ? 'badge-blue'
                              : user.role === 'FACULTY'
                              ? 'badge-yellow'
                              : 'badge-green'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td style={{ color: '#fff', fontWeight: 600 }}>{user.rollNumber || 'N/A'}</td>
                      <td style={{ color: 'var(--text-subdued)', fontSize: '0.82rem' }}>{user.department}</td>
                      <td>
                        <span className={`badge ${user.status === 'active' ? 'badge-green' : 'badge-red'}`}>
                          {user.status === 'active' ? 'ACTIVE' : 'DEACTIVATED'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', paddingRight: '24px' }}>
                        <div style={{ display: 'inline-flex', gap: '8px', justifyContent: 'flex-end' }}>
                          {/* Toggle Status Button */}
                          <button
                            className="btn-secondary"
                            style={{
                              padding: '5px 10px',
                              fontSize: '0.73rem',
                              color: user.status === 'active' ? 'var(--text-subdued)' : 'var(--accent-green)',
                            }}
                            onClick={() => onToggleStatus(user._id)}
                            title={user.status === 'active' ? 'Deactivate Account' : 'Activate Account'}
                          >
                            {user.status === 'active' ? (
                              <>
                                <UserX size={13} /> Deactivate
                              </>
                            ) : (
                              <>
                                <UserCheck size={13} /> Activate
                              </>
                            )}
                          </button>

                          {/* Permanently Delete User Button */}
                          <button
                            className="btn-secondary"
                            style={{
                              padding: '5px 10px',
                              fontSize: '0.73rem',
                              color: isCurrentActiveUser ? 'var(--text-muted)' : '#ef4444',
                              borderColor: isCurrentActiveUser ? 'transparent' : 'rgba(239, 68, 68, 0.25)',
                              cursor: isCurrentActiveUser ? 'not-allowed' : 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                            disabled={isCurrentActiveUser}
                            onClick={() => setUserToDelete(user)}
                            title={
                              isCurrentActiveUser
                                ? 'Cannot delete current logged-in account'
                                : 'Permanently Delete User from Database'
                            }
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete User Confirmation Modal */}
      {userToDelete && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '480px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.15)',
                  color: '#ef4444',
                  padding: '10px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                  Permanently Delete User?
                </h3>
                <span style={{ fontSize: '0.78rem', color: '#ef4444', fontWeight: 700 }}>
                  Database Deletion Action
                </span>
              </div>
            </div>

            <p style={{ color: 'var(--text-subdued)', fontSize: '0.86rem', lineHeight: '1.5', marginBottom: '16px' }}>
              You are about to permanently delete this user account from the MongoDB database (<strong style={{ color: '#fff' }}>smart_placement_db</strong>). This action cannot be undone.
            </p>

            {/* Target User Details Card */}
            <div
              style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 16px',
                marginBottom: '20px',
              }}
            >
              <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.95rem' }}>
                {userToDelete.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Email: <strong style={{ color: 'var(--text-subdued)' }}>{userToDelete.email}</strong>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <span className="badge badge-blue">{userToDelete.role}</span>
                <span className="badge badge-yellow">{userToDelete.department || 'MCA'}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setUserToDelete(null)}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                type="button"
                style={{
                  background: '#ef4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 'var(--radius-pill)',
                  padding: '10px 20px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: isDeleting ? 'not-allowed' : 'pointer',
                }}
                disabled={isDeleting}
                onClick={handleConfirmDelete}
              >
                <Trash2 size={14} />
                {isDeleting ? 'Deleting from Database...' : 'Permanently Delete User'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '540px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="badge badge-green">Administrative Authority</span>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
                  Provision New User Account
                </h2>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit}>
              <div className="sp-form-group">
                <label className="sp-label">Full Name *</label>
                <input
                  type="text"
                  className="sp-input"
                  required
                  value={newUserData.name}
                  onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
                  placeholder="e.g. Rahul Verma"
                />
              </div>

              <div className="sp-form-group">
                <label className="sp-label">Institutional Email *</label>
                <input
                  type="email"
                  className="sp-input"
                  required
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  placeholder="e.g. rahul.verma@placement.edu"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label className="sp-label">System Role *</label>
                  <select
                    className="sp-select"
                    value={newUserData.role}
                    onChange={(e) => setNewUserData({ ...newUserData, role: e.target.value })}
                  >
                    <option value="STUDENT">STUDENT</option>
                    <option value="FACULTY">FACULTY</option>
                    <option value="PLACEMENT_OFFICER">PLACEMENT_OFFICER</option>
                  </select>
                </div>
                <div>
                  <label className="sp-label">Roll Number / ID</label>
                  <input
                    type="text"
                    className="sp-input"
                    value={newUserData.rollNumber}
                    onChange={(e) => setNewUserData({ ...newUserData, rollNumber: e.target.value })}
                    placeholder="MCA-2024-067"
                  />
                </div>
              </div>

              <div className="sp-form-group">
                <label className="sp-label">Department</label>
                <input
                  type="text"
                  className="sp-input"
                  value={newUserData.department}
                  onChange={(e) => setNewUserData({ ...newUserData, department: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-spotify">
                  <UserPlus size={15} /> Create & Persist User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
