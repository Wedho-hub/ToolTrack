import React, { useState, useEffect } from 'react';
import { usersAPI } from '../../api';
import Navbar from '../components/Navbar';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState(false);
  const [addForm, setAddForm] = useState({ name: '', email: '', password: '', role: 'worker' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await usersAPI.getAll();
      setUsers(res.data.users || []);
    } catch {
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await usersAPI.delete(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      setDeleteConfirm(null);
    } catch {
      setError('Failed to remove user. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setAddError('');
    if (addForm.password.length < 6) {
      setAddError('Password must be at least 6 characters.');
      return;
    }
    setAdding(true);
    try {
      const res = await usersAPI.create(addForm);
      setUsers(prev => [...prev, res.data.user]);
      setAddSuccess(true);
      setTimeout(() => {
        setShowAddModal(false);
        setAddSuccess(false);
        setAddForm({ name: '', email: '', password: '', role: 'worker' });
      }, 1200);
    } catch (err) {
      setAddError(err.response?.data?.message || 'Failed to create user.');
    } finally {
      setAdding(false);
    }
  };

  const resetAddModal = () => {
    setShowAddModal(false);
    setAddError('');
    setAddSuccess(false);
    setAddForm({ name: '', email: '', password: '', role: 'worker' });
  };

  const admins = users.filter(u => u.role === 'admin');
  const workers = users.filter(u => u.role === 'worker');

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />

      <div className="container py-5">

        {/* Header */}
        <div className="d-flex align-items-start align-items-md-center justify-content-between flex-column flex-md-row gap-3 mb-4">
          <div>
            <h2 className="fw-black mb-1" style={{ letterSpacing: '-0.5px' }}>Manage Users</h2>
            <p className="text-muted mb-0">
              {users.length} team member{users.length !== 1 ? 's' : ''} &mdash;{' '}
              {admins.length} admin{admins.length !== 1 ? 's' : ''}, {workers.length} worker{workers.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            className="btn btn-primary d-flex align-items-center gap-2 fw-semibold"
            onClick={() => setShowAddModal(true)}
            style={{ borderRadius: '0.75rem', whiteSpace: 'nowrap' }}
          >
            <i className="bi bi-person-plus"></i>Add User
          </button>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2" style={{ borderRadius: '0.75rem' }}>
            <i className="bi bi-exclamation-circle-fill flex-shrink-0"></i>
            <span>{error}</span>
            <button className="btn btn-link text-danger ms-auto p-0" onClick={() => setError('')}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        )}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading users…</span>
            </div>
            <p className="text-muted mt-3">Loading team members…</p>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-people text-muted" style={{ fontSize: '3rem' }}></i>
            <p className="text-muted mt-3">No users yet. Add your first team member above.</p>
          </div>
        ) : (
          <div className="card border-0 shadow-sm" style={{ borderRadius: '1rem', overflow: 'hidden' }}>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #e2e8f0' }}>
                    <th className="ps-4 py-3 text-uppercase fw-semibold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>User</th>
                    <th className="py-3 text-uppercase fw-semibold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Role</th>
                    <th className="py-3 text-uppercase fw-semibold text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Joined</th>
                    <th className="py-3 pe-4 text-uppercase fw-semibold text-muted text-end" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td className="ps-4 py-3">
                        <div className="d-flex align-items-center gap-3">
                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                            style={{
                              width: 40,
                              height: 40,
                              background: user.role === 'admin' ? '#7c3aed' : '#2563eb',
                              fontSize: '1rem',
                            }}
                          >
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="fw-semibold" style={{ lineHeight: 1.3 }}>{user.name}</div>
                            <div className="text-muted" style={{ fontSize: '0.8rem' }}>{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <span
                          className="badge rounded-pill px-3 py-2"
                          style={{
                            background: user.role === 'admin' ? '#ede9fe' : '#dbeafe',
                            color: user.role === 'admin' ? '#7c3aed' : '#2563eb',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                          }}
                        >
                          <i className={`bi ${user.role === 'admin' ? 'bi-shield-lock' : 'bi-person'} me-1`}></i>
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 text-muted" style={{ fontSize: '0.875rem' }}>
                        {new Date(user.createdAt).toLocaleDateString('en-ZA', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="py-3 pe-4 text-end">
                        {deleteConfirm === user._id ? (
                          <div className="d-flex justify-content-end gap-2">
                            <button
                              className="btn btn-danger btn-sm fw-semibold"
                              onClick={() => handleDelete(user._id)}
                              disabled={deleting === user._id}
                              style={{ borderRadius: '0.5rem' }}
                            >
                              {deleting === user._id
                                ? <><span className="spinner-border spinner-border-sm me-1" />Removing…</>
                                : 'Confirm Remove'}
                            </button>
                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={() => setDeleteConfirm(null)}
                              style={{ borderRadius: '0.5rem' }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => setDeleteConfirm(user._id)}
                            style={{ borderRadius: '0.5rem' }}
                          >
                            <i className="bi bi-trash me-1"></i>Remove
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div
          className="modal show d-block"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={e => { if (e.target === e.currentTarget) resetAddModal(); }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-xl" style={{ borderRadius: '1.25rem' }}>
              <div className="modal-header border-0 pb-0 pt-4 px-4">
                <div>
                  <h5 className="modal-title fw-black mb-0">Add New User</h5>
                  <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                    They'll receive a temporary password to log in and change.
                  </p>
                </div>
                <button className="btn-close" onClick={resetAddModal} />
              </div>

              <div className="modal-body px-4 py-3">
                {addSuccess ? (
                  <div className="text-center py-3 success-reveal">
                    <div className="pop-in d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{ width: 64, height: 64, background: '#d1fae5' }}>
                      <i className="bi bi-check-lg text-success" style={{ fontSize: '2rem' }}></i>
                    </div>
                    <p className="fw-semibold text-success mb-0">User added successfully!</p>
                  </div>
                ) : (
                  <>
                    {addError && (
                      <div className="alert alert-danger py-2 d-flex align-items-center gap-2" style={{ borderRadius: '0.75rem' }}>
                        <i className="bi bi-exclamation-circle-fill flex-shrink-0"></i>
                        <span>{addError}</span>
                      </div>
                    )}
                    <form id="addUserForm" onSubmit={handleAddUser}>
                      <div className="mb-3">
                        <label className="form-label fw-semibold" style={{ fontSize: '0.875rem' }}>Full name</label>
                        <input
                          type="text"
                          className="form-control"
                          style={{ borderRadius: '0.75rem' }}
                          value={addForm.name}
                          onChange={e => setAddForm({ ...addForm, name: e.target.value })}
                          required
                          placeholder="Jane Smith"
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-semibold" style={{ fontSize: '0.875rem' }}>Email address</label>
                        <input
                          type="email"
                          className="form-control"
                          style={{ borderRadius: '0.75rem' }}
                          value={addForm.email}
                          onChange={e => setAddForm({ ...addForm, email: e.target.value })}
                          required
                          placeholder="jane@company.com"
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-semibold" style={{ fontSize: '0.875rem' }}>Temporary password</label>
                        <input
                          type="text"
                          className="form-control"
                          style={{ borderRadius: '0.75rem' }}
                          value={addForm.password}
                          onChange={e => setAddForm({ ...addForm, password: e.target.value })}
                          required
                          placeholder="Min. 6 characters"
                          minLength={6}
                        />
                        <small className="text-muted">Share this with the user — they can change it after logging in.</small>
                      </div>
                      <div className="mb-1">
                        <label className="form-label fw-semibold" style={{ fontSize: '0.875rem' }}>Role</label>
                        <div className="d-flex gap-2">
                          {['worker', 'admin'].map(r => (
                            <label
                              key={r}
                              className="flex-fill d-flex align-items-center gap-2 p-3 rounded-3 border"
                              style={{
                                cursor: 'pointer',
                                borderColor: addForm.role === r ? '#2563eb' : '#e2e8f0',
                                background: addForm.role === r ? '#dbeafe' : '#fff',
                                transition: 'all 0.15s',
                              }}
                            >
                              <input
                                type="radio"
                                className="d-none"
                                name="addRole"
                                value={r}
                                checked={addForm.role === r}
                                onChange={e => setAddForm({ ...addForm, role: e.target.value })}
                              />
                              <i
                                className={`bi ${r === 'admin' ? 'bi-shield-lock' : 'bi-person'}`}
                                style={{ color: addForm.role === r ? '#2563eb' : '#64748b' }}
                              ></i>
                              <div>
                                <div className="fw-semibold text-capitalize" style={{ fontSize: '0.85rem' }}>{r}</div>
                                <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                                  {r === 'admin' ? 'Full access' : 'View & return'}
                                </div>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    </form>
                  </>
                )}
              </div>

              {!addSuccess && (
                <div className="modal-footer border-0 px-4 pb-4 pt-2">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={resetAddModal}
                    style={{ borderRadius: '0.75rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary fw-semibold px-4"
                    type="submit"
                    form="addUserForm"
                    disabled={adding}
                    style={{ borderRadius: '0.75rem' }}
                  >
                    {adding ? (
                      <><span className="spinner-border spinner-border-sm me-2" />Adding…</>
                    ) : (
                      <><i className="bi bi-person-plus me-2"></i>Add User</>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
