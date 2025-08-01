import React, { useEffect, useState } from 'react';
import axios from 'axios';

const WorkerDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:4000/api/appointments');
      setBookings(res.data.data);
    } catch (err) {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleAction = async (id, status) => {
    setActionLoading(id + status);
    try {
      await axios.put(`http://localhost:4000/api/appointments/${id}`, { status });
      await fetchBookings();
    } catch (err) {
      alert('Failed to update booking status.');
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Pending': 'badge-warning',
      'Accepted': 'badge-info',
      'Completed': 'badge-success',
      'Rejected': 'badge-error'
    };
    return `badge ${statusClasses[status] || 'badge-neutral'}`;
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const formatTime = (timeStr) => {
    try {
      const [hours, minutes] = timeStr.split(':');
      const time = new Date();
      time.setHours(parseInt(hours), parseInt(minutes));
      return time.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return timeStr;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-4">
              <span className="loading loading-spinner loading-lg text-primary"></span>
              <p className="text-base-content/70">Loading appointments...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      {/* Header */}
      <div className="bg-base-200 border-b border-base-300">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-base-content">Service Dashboard</h1>
              <p className="text-base-content/70 mt-2">Manage your service appointments and bookings</p>
            </div>
            <div className="stats bg-base-100 shadow">
              <div className="stat">
                <div className="stat-title">Total Bookings</div>
                <div className="stat-value text-2xl">{bookings.length}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Pending</div>
                <div className="stat-value text-2xl text-warning">
                  {bookings.filter(b => b.status === 'Pending').length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {bookings.length === 0 ? (
          <div className="text-center py-16">
            <div className="mockup-window border bg-base-200 max-w-md mx-auto">
              <div className="flex justify-center px-4 py-16 bg-base-100">
                <div className="text-center">
                  <svg className="mx-auto h-12 w-12 text-base-content/40 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <h3 className="text-lg font-medium text-base-content mb-2">No appointments found</h3>
                  <p className="text-base-content/60">Check back later for new service requests</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body p-0">
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead className="bg-base-200">
                    <tr>
                      <th className="text-sm font-semibold text-base-content/80">#</th>
                      <th className="text-sm font-semibold text-base-content/80">Customer ID</th>
                      <th className="text-sm font-semibold text-base-content/80">Vehicle Details</th>
                      <th className="text-sm font-semibold text-base-content/80">Schedule</th>
                      <th className="text-sm font-semibold text-base-content/80">Status</th>
                      <th className="text-sm font-semibold text-base-content/80">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking, idx) => (
                      <tr key={booking.id} className="hover:bg-base-50">
                        <td className="font-medium text-base-content/80">
                          #{String(idx + 1).padStart(3, '0')}
                        </td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar placeholder">
                              <div className="bg-primary text-primary-content rounded-full w-8 h-8">
                                <span className="text-xs font-medium">
                                  {booking.userId?.toString().slice(-2) || 'U'}
                                </span>
                              </div>
                            </div>
                            <span className="font-medium">{booking.userId}</span>
                          </div>
                        </td>
                        <td>
                          <div className="space-y-1">
                            <div className="font-medium text-base-content">{booking.vehicleName}</div>
                            <div className="text-sm text-base-content/60 capitalize">
                              {booking.vehicleType}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="space-y-1">
                            <div className="font-medium">{formatDate(booking.date)}</div>
                            <div className="text-sm text-base-content/60">{formatTime(booking.time)}</div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadge(booking.status)} font-medium`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <div className="flex gap-2">
                            {booking.status === 'Pending' && (
                              <>
                                <button
                                  className="btn btn-success btn-sm font-medium"
                                  disabled={actionLoading === booking.id + 'Accepted'}
                                  onClick={() => handleAction(booking.id, 'Accepted')}
                                >
                                  {actionLoading === booking.id + 'Accepted' ? (
                                    <>
                                      <span className="loading loading-spinner loading-xs"></span>
                                      Accepting...
                                    </>
                                  ) : (
                                    <>
                                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                      </svg>
                                      Accept
                                    </>
                                  )}
                                </button>
                                <button
                                  className="btn btn-error btn-sm font-medium"
                                  disabled={actionLoading === booking.id + 'Rejected'}
                                  onClick={() => handleAction(booking.id, 'Rejected')}
                                >
                                  {actionLoading === booking.id + 'Rejected' ? (
                                    <>
                                      <span className="loading loading-spinner loading-xs"></span>
                                      Rejecting...
                                    </>
                                  ) : (
                                    <>
                                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                      </svg>
                                      Reject
                                    </>
                                  )}
                                </button>
                              </>
                            )}
                            {booking.status === 'Accepted' && (
                              <button
                                className="btn btn-primary btn-sm font-medium"
                                disabled={actionLoading === booking.id + 'Completed'}
                                onClick={() => handleAction(booking.id, 'Completed')}
                              >
                                {actionLoading === booking.id + 'Completed' ? (
                                  <>
                                    <span className="loading loading-spinner loading-xs"></span>
                                    Completing...
                                  </>
                                ) : (
                                  <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Mark Complete
                                  </>
                                )}
                              </button>
                            )}
                            {(booking.status === 'Completed' || booking.status === 'Rejected') && (
                              <span className="text-sm text-base-content/50 px-3 py-2">
                                No actions available
                              </span>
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
        )}
      </div>
    </div>
  );
};

export default WorkerDashboard;