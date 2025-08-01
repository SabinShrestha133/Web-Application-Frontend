import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Activity,
  Car,
  TrendingUp,
  BarChart3
} from 'lucide-react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const usersRes = await axios.get('http://localhost:4000/api/users');
        setUsers(usersRes.data.data);
        const bookingsRes = await axios.get('http://localhost:4000/api/appointments');
        setBookings(bookingsRes.data.data);
      } catch (err) {
        setUsers([]);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Stats
  const now = new Date();
  const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const bookingsLast24h = bookings.filter(b => new Date(b.date) >= last24h);
  const pendingCount = bookings.filter(b => b.status === 'Pending').length;
  const rejectedCount = bookings.filter(b => b.status === 'Rejected').length;
  const completedCount = bookings.filter(b => b.status === 'Completed').length;
  const usersCount = users.filter(u => u.role === 'user').length;
  const workersCount = users.filter(u => u.role === 'worker').length;

  const StatCard = ({ icon: Icon, title, value, subtitle, iconColor, trend }) => (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300">
      <div className="card-body">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-base-content/70 uppercase tracking-wide">{title}</h3>
            <div className="flex items-end space-x-2">
              <p className="text-3xl font-bold text-base-content mt-2">{value}</p>
              {trend && (
                <div className="flex items-center text-success text-sm mb-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>{trend}</span>
                </div>
              )}
            </div>
            {subtitle && <p className="text-xs text-base-content/60 mt-1">{subtitle}</p>}
          </div>
          <div className={`p-3 rounded-full ${iconColor} bg-opacity-10`}>
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>
        </div>
      </div>
    </div>
  );

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Pending': { class: 'badge-warning', icon: AlertCircle },
      'Completed': { class: 'badge-success', icon: CheckCircle },
      'Rejected': { class: 'badge-error', icon: XCircle }
    };
    
    const config = statusConfig[status] || statusConfig['Pending'];
    const Icon = config.icon;
    
    return (
      <div className={`badge ${config.class} gap-2 p-3`}>
        <Icon className="w-3 h-3" />
        {status}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-base-content/70 text-lg mt-4">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Header */}
      <div className="navbar bg-base-100 shadow-lg border-b border-base-300">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-12">
                <BarChart3 className="w-6 h-6" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-base-content">Admin Dashboard</h1>
              <p className="text-sm text-base-content/60">Vehicle Wash Management System</p>
            </div>
          </div>
        </div>
        <div className="flex-none">
          <div className="flex items-center space-x-2 text-xs text-base-content/60 bg-base-200 px-3 py-2 rounded-lg">
            <Activity className="w-4 h-4" />
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Users}
            title="Total Users"
            value={usersCount}
            subtitle="Active customers"
            iconColor="text-primary"
            trend="+12%"
          />
          <StatCard
            icon={UserCheck}
            title="Workers"
            value={workersCount}
            subtitle="Service staff"
            iconColor="text-secondary"
            trend="+5%"
          />
          <StatCard
            icon={Calendar}
            title="Total Bookings"
            value={bookings.length}
            subtitle="All time appointments"
            iconColor="text-accent"
            trend="+18%"
          />
          <StatCard
            icon={Clock}
            title="Recent Activity"
            value={bookingsLast24h.length}
            subtitle="Last 24 hours"
            iconColor="text-info"
          />
        </div>

        {/* Appointment Status Overview */}
        <div className="card bg-base-100 shadow-xl border border-base-300">
          <div className="card-body">
            <div className="flex items-center mb-6">
              <Calendar className="w-6 h-6 text-primary mr-3" />
              <div>
                <h2 className="text-xl font-semibold text-base-content">Appointment Status Overview</h2>
                <p className="text-sm text-base-content/60">Current booking status distribution</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card bg-warning/5 border border-warning/20 hover:shadow-lg transition-shadow">
                <div className="card-body text-center">
                  <AlertCircle className="w-8 h-8 text-warning mx-auto mb-2" />
                  <div className="text-3xl font-bold text-warning mb-2">{pendingCount}</div>
                  <div className="text-base-content font-medium">Pending Appointments</div>
                  <div className="text-xs text-base-content/60 mt-1">Awaiting confirmation</div>
                </div>
              </div>
              
              <div className="card bg-error/5 border border-error/20 hover:shadow-lg transition-shadow">
                <div className="card-body text-center">
                  <XCircle className="w-8 h-8 text-error mx-auto mb-2" />
                  <div className="text-3xl font-bold text-error mb-2">{rejectedCount}</div>
                  <div className="text-base-content font-medium">Rejected Appointments</div>
                  <div className="text-xs text-base-content/60 mt-1">Declined bookings</div>
                </div>
              </div>
              
              <div className="card bg-success/5 border border-success/20 hover:shadow-lg transition-shadow">
                <div className="card-body text-center">
                  <CheckCircle className="w-8 h-8 text-success mx-auto mb-2" />
                  <div className="text-3xl font-bold text-success mb-2">{completedCount}</div>
                  <div className="text-base-content font-medium">Completed Services</div>
                  <div className="text-xs text-base-content/60 mt-1">Successfully finished</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            className="btn btn-primary btn-lg gap-3 shadow-lg hover:shadow-xl transition-all"
            onClick={() => navigate('/admin/users')}
          >
            <Users className="w-5 h-5" />
            Manage Users & Workers
          </button>
          <button
            className="btn btn-secondary btn-lg gap-3 shadow-lg hover:shadow-xl transition-all"
            onClick={() => navigate('/admin/booking')}
          >
            <Calendar className="w-5 h-5" />
            Appointment History
          </button>
        </div>

        {/* Recent Activity Table */}
        <div className="card bg-base-100 shadow-xl border border-base-300">
          <div className="card-body p-0">
            <div className="p-6 border-b border-base-300 bg-base-200/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Activity className="w-6 h-6 text-primary mr-3" />
                  <div>
                    <h2 className="text-xl font-semibold text-base-content">Recent Booking Activity</h2>
                    <p className="text-sm text-base-content/60">Latest appointments and their status</p>
                  </div>
                </div>
                <div className="badge badge-neutral">
                  {bookings.length} Total
                </div>
              </div>
            </div>
            
            {bookings.length === 0 ? (
              <div className="p-12 text-center">
                <Car className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
                <p className="text-base-content/60 text-lg mb-2">No booking activity found</p>
                <p className="text-base-content/40 text-sm">Appointments will appear here once customers start booking</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr className="bg-base-200">
                      <th className="text-base-content/70">#</th>
                      <th className="text-base-content/70">Customer</th>
                      <th className="text-base-content/70">Vehicle Details</th>
                      <th className="text-base-content/70">Schedule</th>
                      <th className="text-base-content/70">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(-10).reverse().map((booking, idx) => (
                      <tr key={booking.id} className="hover:bg-base-200/50 transition-colors">
                        <td>
                          <div className="badge badge-ghost font-mono">
                            #{String(idx + 1).padStart(2, '0')}
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center space-x-3">
                            <div className="avatar placeholder">
                              <div className="bg-primary/20 text-primary rounded-full w-10 h-10">
                                <span className="text-xs font-bold">
                                  {String(booking.userId).slice(-2)}
                                </span>
                              </div>
                            </div>
                            <div>
                              <div className="font-medium text-base-content">{booking.userId}</div>
                              <div className="text-xs text-base-content/60">Customer ID</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="font-medium text-base-content">{booking.vehicleName}</div>
                            <div className="text-sm text-base-content/60 flex items-center">
                              <Car className="w-3 h-3 mr-1" />
                              {booking.vehicleType}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="font-medium text-base-content">{booking.date}</div>
                            <div className="text-sm text-base-content/60 flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {booking.time}
                            </div>
                          </div>
                        </td>
                        <td>
                          {getStatusBadge(booking.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;