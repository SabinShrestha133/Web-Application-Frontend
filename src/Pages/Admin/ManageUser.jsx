import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:4000/api/users');
      setUsers(res.data.data);
    } catch (err) {
      setUsers([]);
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (id, newRole) => {
    setActionLoading(id + newRole);
    try {
      await axios.put(`http://localhost:4000/api/users/${id}`, { role: newRole });
      await fetchUsers();
    } catch (err) {
      setError('Failed to change user role. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }
    
    setActionLoading(id + 'delete');
    try {
      await axios.delete(`http://localhost:4000/api/users/${id}`);
      await fetchUsers();
      // Clear selected user if they were deleted
      if (selectedUser && selectedUser.id === id) {
        setSelectedUser(null);
        setAppointments([]);
      }
    } catch (err) {
      setError('Failed to delete user. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleViewAppointments = async (user) => {
    setSelectedUser(user);
    setAppointments([]);
    setAppointmentsLoading(true);
    try {
      const res = await axios.get(`http://localhost:4000/api/appointments/user/${user.id}`);
      setAppointments(res.data.data);
    } catch (err) {
      setAppointments([]);
      setError('Failed to load appointments for this user.');
    } finally {
      setAppointmentsLoading(false);
    }
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case 'admin':
        return 'badge badge-error';
      case 'worker':
        return 'badge badge-warning';
      default:
        return 'badge badge-info';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'badge badge-success';
      case 'pending':
        return 'badge badge-warning';
      case 'cancelled':
        return 'badge badge-error';
      case 'completed':
        return 'badge badge-info';
      default:
        return 'badge badge-ghost';
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const formatTime = (timeString) => {
    try {
      return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return timeString;
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-base-content mb-2">User Management</h1>
        <p className="text-base-content/70">Manage user roles and view appointment history</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="alert alert-error mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
          <button 
            className="btn btn-ghost btn-sm"
            onClick={() => setError('')}
          >
            ✕
          </button>
        </div>
      )}

      {/* Users Table */}
      <div className="card bg-base-100 shadow-xl mb-8">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="card-title text-2xl">Users</h2>
            <button 
              className="btn btn-primary btn-sm"
              onClick={fetchUsers}
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              )}
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-20">👥</div>
              <p className="text-base-content/70 text-lg">No users found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th className="text-base-content/80">#</th>
                    <th className="text-base-content/80">User</th>
                    <th className="text-base-content/80">Email</th>
                    <th className="text-base-content/80">Role</th>
                    <th className="text-base-content/80">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, idx) => (
                    <tr key={user.id} className="hover">
                      <td className="font-mono text-sm">{idx + 1}</td>
                      <td>
                        <div className="flex items-center space-x-3">
                          <div className="avatar placeholder">
                            <div className="bg-neutral text-neutral-content rounded-full w-8">
                              <span className="text-xs">
                                {user.firstname?.charAt(0)}{user.lastname?.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div>
                            <div className="font-semibold">
                              {user.firstname} {user.lastname}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="text-base-content/70">{user.email}</td>
                      <td>
                        <span className={getRoleBadgeClass(user.role)}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-2">
                          {user.role === 'user' && (
                            <button
                              className="btn btn-warning btn-xs"
                              disabled={actionLoading === user.id + 'worker'}
                              onClick={() => handleRoleChange(user.id, 'worker')}
                            >
                              {actionLoading === user.id + 'worker' ? (
                                <span className="loading loading-spinner loading-xs"></span>
                              ) : null}
                              {actionLoading === user.id + 'worker' ? 'Promoting...' : 'Promote to Worker'}
                            </button>
                          )}
                          {user.role === 'worker' && (
                            <button
                              className="btn btn-info btn-xs"
                              disabled={actionLoading === user.id + 'user'}
                              onClick={() => handleRoleChange(user.id, 'user')}
                            >
                              {actionLoading === user.id + 'user' ? (
                                <span className="loading loading-spinner loading-xs"></span>
                              ) : null}
                              {actionLoading === user.id + 'user' ? 'Demoting...' : 'Demote to User'}
                            </button>
                          )}
                          <button
                            className="btn btn-primary btn-xs"
                            onClick={() => handleViewAppointments(user)}
                          >
                            View Appointments
                          </button>
                          <button
                            className="btn btn-error btn-xs"
                            disabled={actionLoading === user.id + 'delete'}
                            onClick={() => handleDelete(user.id)}
                          >
                            {actionLoading === user.id + 'delete' ? (
                              <span className="loading loading-spinner loading-xs"></span>
                            ) : null}
                            {actionLoading === user.id + 'delete' ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Appointments Section */}
      {selectedUser && (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="card-title text-2xl">Appointments</h2>
                <p className="text-base-content/70">
                  Showing appointments for {selectedUser.firstname} {selectedUser.lastname}
                </p>
              </div>
              <button 
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSelectedUser(null);
                  setAppointments([]);
                }}
              >
                ✕ Close
              </button>
            </div>

            {appointmentsLoading ? (
              <div className="flex justify-center items-center py-12">
                <span className="loading loading-spinner loading-lg"></span>
              </div>
            ) : appointments.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4 opacity-20">📅</div>
                <p className="text-base-content/70 text-lg">No appointments found for this user</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th className="text-base-content/80">#</th>
                      <th className="text-base-content/80">Vehicle</th>
                      <th className="text-base-content/80">Date & Time</th>
                      <th className="text-base-content/80">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt, idx) => (
                      <tr key={appt.id} className="hover">
                        <td className="font-mono text-sm">{idx + 1}</td>
                        <td>
                          <div>
                            <div className="font-semibold">{appt.vehicleName}</div>
                            <div className="text-sm text-base-content/70">
                              {appt.vehicleType}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="font-semibold">{formatDate(appt.date)}</div>
                            <div className="text-sm text-base-content/70">
                              {formatTime(appt.time)}
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={getStatusBadgeClass(appt.status)}>
                            {appt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUser;