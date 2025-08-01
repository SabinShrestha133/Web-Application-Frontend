import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const MyAppointment = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user || !user.id) {
        setLoading(false);
        return;
      }
      
      try {
        setError(null);
        const res = await axios.get(`http://localhost:4000/api/appointments/user/${user.id}`);
        setAppointments(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch appointments:', err);
        setError('Failed to load appointments. Please try again.');
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAppointments();
  }, [user]);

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
      // Handle both 24-hour and 12-hour formats
      const time = new Date(`2000-01-01 ${timeString}`);
      return time.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return timeString;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'badge-success';
      case 'confirmed':
        return 'badge-info';
      case 'pending':
        return 'badge-warning';
      case 'cancelled':
        return 'badge-error';
      default:
        return 'badge-neutral';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <span className="ml-3 text-lg">Loading your appointments...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-content" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-base-content">My Appointments</h1>
              <p className="text-base-content/70 mt-1">View and manage your service appointments</p>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="alert alert-error mb-6">
            <svg className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Appointments Table */}
        {appointments.length === 0 ? (
          <div className="card bg-base-200 shadow-sm">
            <div className="card-body text-center py-16">
              <div className="w-20 h-20 bg-base-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-base-content/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-base-content mb-2">No Appointments Found</h3>
              <p className="text-base-content/70 mb-6">You haven't booked any appointments yet.</p>
              <button 
                onClick={() => navigate('/book-appointment')}
                className="btn btn-primary"
              >
                Book Your First Appointment
              </button>
            </div>
          </div>
        ) : (
          <div className="card bg-base-100 shadow-sm border border-base-300">
            <div className="card-body p-0">
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead className="bg-base-200">
                    <tr>
                      <th className="text-base-content font-semibold">#</th>
                      <th className="text-base-content font-semibold">Vehicle Type</th>
                      <th className="text-base-content font-semibold">Vehicle Name</th>
                      <th className="text-base-content font-semibold">Date</th>
                      <th className="text-base-content font-semibold">Time</th>
                      <th className="text-base-content font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt, idx) => (
                      <tr key={appt.id} className="hover:bg-base-50 transition-colors">
                        <td className="font-medium text-base-content/80">{idx + 1}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M8 16a2 2 0 002 2h4a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 00-2 0v1H9V3a1 1 0 00-2 0v1H6a2 2 0 00-2 2v10z"/>
                              </svg>
                            </div>
                            <span className="font-medium text-base-content">{appt.vehicleType || 'N/A'}</span>
                          </div>
                        </td>
                        <td className="text-base-content font-medium">{appt.vehicleName || 'N/A'}</td>
                        <td className="text-base-content/80">{formatDate(appt.date)}</td>
                        <td className="text-base-content/80">{formatTime(appt.time)}</td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(appt.status)} badge-sm font-medium`}>
                            {appt.status?.charAt(0).toUpperCase() + appt.status?.slice(1) || 'Unknown'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Summary Card */}
        {appointments.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-title text-base-content/70">Total Appointments</div>
              <div className="stat-value text-primary">{appointments.length}</div>
            </div>
            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-title text-base-content/70">Completed</div>
              <div className="stat-value text-success">
                {appointments.filter(appt => appt.status?.toLowerCase() === 'completed').length}
              </div>
            </div>
            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-title text-base-content/70">Pending</div>
              <div className="stat-value text-warning">
                {appointments.filter(appt => appt.status?.toLowerCase() === 'pending').length}
              </div>
            </div>
            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-title text-base-content/70">Confirmed</div>
              <div className="stat-value text-info">
                {appointments.filter(appt => appt.status?.toLowerCase() === 'confirmed').length}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAppointment;