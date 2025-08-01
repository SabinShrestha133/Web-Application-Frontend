import React, { useEffect, useState } from 'react';
import {
  Car,
  Bike,
  Truck,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  ChevronDown,
  Filter,
  Calendar,
  User,
  Search,
  RefreshCw,
} from 'lucide-react';

const statusOptions = ['All', 'Pending', 'Accepted', 'Rejected', 'Completed'];
const vehicleTypeOptions = ['All', 'Car', 'Bike', 'Truck', 'Other'];

const statusConfig = {
  Pending: { 
    class: 'bg-warning/20 text-warning border-warning/30', 
    icon: <Clock className="w-4 h-4" aria-hidden="true" /> 
  },
  Accepted: { 
    class: 'bg-info/20 text-info border-info/30', 
    icon: <CheckCircle className="w-4 h-4" aria-hidden="true" /> 
  },
  Rejected: { 
    class: 'bg-error/20 text-error border-error/30', 
    icon: <XCircle className="w-4 h-4" aria-hidden="true" /> 
  },
  Completed: { 
    class: 'bg-success/20 text-success border-success/30', 
    icon: <CheckCircle className="w-4 h-4" aria-hidden="true" /> 
  },
};

const vehicleIcons = {
  Car: <Car className="w-5 h-5 text-base-content/70" aria-hidden="true" />,
  Bike: <Bike className="w-5 h-5 text-base-content/70" aria-hidden="true" />,
  Truck: <Truck className="w-5 h-5 text-base-content/70" aria-hidden="true" />,
  Other: <Car className="w-5 h-5 text-base-content/70" aria-hidden="true" />,
};

const StatusBadge = ({ status }) => {
  const { class: badgeClass, icon } = statusConfig[status] || statusConfig['Pending'];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold border ${badgeClass} select-none`}
      aria-label={`Status: ${status}`}
    >
      {icon}
      <span>{status}</span>
    </span>
  );
};

const FilterSelect = ({ label, options, value, onChange, icon }) => (
  <div className="form-control">
    <label className="label">
      <span className="label-text font-semibold text-base-content/80 flex items-center gap-2">
        {icon}
        {label}
      </span>
    </label>
    <div className="relative">
      <select
        className="select select-bordered w-full bg-base-100 border-base-300 focus:border-primary focus:outline-none"
        value={value}
        onChange={onChange}
        aria-label={label}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none w-4 h-4 text-base-content/50" />
    </div>
  </div>
);

const formatDate = (dateString) => {
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    weekday: 'short'
  };
  const d = new Date(dateString);
  return isNaN(d) ? dateString : d.toLocaleDateString(undefined, options);
};

const BookingRow = ({ booking, idx }) => (
  <tr className="hover:bg-base-200/50 transition-all duration-200 border-b border-base-300/50">
    <td className="py-4">
      <div className="badge badge-outline badge-neutral font-mono text-xs">
        #{String(booking.id || idx + 1).toString().padStart(4, '0')}
      </div>
    </td>
    <td className="py-4">
      <div className="flex items-center gap-2">
        <div className="avatar placeholder">
          <div className="bg-neutral text-neutral-content rounded-full w-8 h-8">
            <User className="w-4 h-4" />
          </div>
        </div>
        <span className="font-semibold text-base-content">{booking.userId}</span>
      </div>
    </td>
    <td className="py-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-base-200 rounded-lg">
          {vehicleIcons[booking.vehicleType] || vehicleIcons['Other']}
        </div>
        <span className="capitalize font-medium">{booking.vehicleType}</span>
      </div>
    </td>
    <td className="py-4 font-medium text-base-content">{booking.vehicleName}</td>
    <td className="py-4">
      <div className="flex items-center gap-2 text-base-content/80">
        <Calendar className="w-4 h-4" />
        <span className="text-sm">{formatDate(booking.date)}</span>
      </div>
    </td>
    <td className="py-4">
      <div className="flex items-center gap-2 font-mono text-sm bg-base-200 px-3 py-1 rounded-lg w-fit">
        <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
        <span>{booking.time}</span>
      </div>
    </td>
    <td className="py-4">
      <StatusBadge status={booking.status} />
    </td>
  </tr>
);

const ManageBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Remove axios dependency and use fetch instead
  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('http://localhost:4000/api/appointments');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setBookings(data.data || data || []);
      } catch (err) {
        console.error('Failed to fetch bookings:', err);
        setError('Failed to load bookings. Please check your connection and try again.');
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const refreshData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:4000/api/appointments');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setBookings(data.data || data || []);
    } catch (err) {
      setError('Failed to refresh bookings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const statusMatch = statusFilter === 'All' || booking.status === statusFilter;
    const vehicleTypeMatch = vehicleTypeFilter === 'All' || booking.vehicleType === vehicleTypeFilter;
    const searchMatch = searchTerm === '' || 
      booking.userId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicleName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicleType?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return statusMatch && vehicleTypeMatch && searchMatch;
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'Pending').length,
    accepted: bookings.filter(b => b.status === 'Accepted').length,
    completed: bookings.filter(b => b.status === 'Completed').length,
    rejected: bookings.filter(b => b.status === 'Rejected').length,
  };

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-base-content mb-2">
              Booking Management
            </h1>
            <p className="text-base-content/70 text-lg">
              Monitor and manage your appointment bookings
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={refreshData}
              className="btn btn-outline btn-primary gap-2"
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="stats shadow-lg bg-base-100 border border-base-300">
            <div className="stat py-4">
              <div className="stat-title text-xs">Total</div>
              <div className="stat-value text-2xl text-primary">{stats.total}</div>
            </div>
          </div>
          <div className="stats shadow-lg bg-base-100 border border-base-300">
            <div className="stat py-4">
              <div className="stat-title text-xs">Pending</div>
              <div className="stat-value text-2xl text-warning">{stats.pending}</div>
            </div>
          </div>
          <div className="stats shadow-lg bg-base-100 border border-base-300">
            <div className="stat py-4">
              <div className="stat-title text-xs">Accepted</div>
              <div className="stat-value text-2xl text-info">{stats.accepted}</div>
            </div>
          </div>
          <div className="stats shadow-lg bg-base-100 border border-base-300">
            <div className="stat py-4">
              <div className="stat-title text-xs">Completed</div>
              <div className="stat-value text-2xl text-success">{stats.completed}</div>
            </div>
          </div>
          <div className="stats shadow-lg bg-base-100 border border-base-300">
            <div className="stat py-4">
              <div className="stat-title text-xs">Rejected</div>
              <div className="stat-value text-2xl text-error">{stats.rejected}</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body p-6">
            <h2 className="card-title text-xl mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters & Search
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-base-content/80 flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Search
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Search by user, vehicle name, or type..."
                  className="input input-bordered bg-base-100 border-base-300 focus:border-primary focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <FilterSelect
                label="Status"
                options={statusOptions}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                icon={<AlertCircle className="w-4 h-4" />}
              />
              
              <FilterSelect
                label="Vehicle Type"
                options={vehicleTypeOptions}
                value={vehicleTypeFilter}
                onChange={(e) => setVehicleTypeFilter(e.target.value)}
                icon={<Car className="w-4 h-4" />}
              />
            </div>
          </div>
        </div>

        {/* Booking Table */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body p-0">
            <div className="px-6 py-4 border-b border-base-300 bg-base-200/30">
              <h2 className="text-xl font-semibold text-base-content flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Bookings ({filteredBookings.length})
              </h2>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="p-12 flex flex-col justify-center items-center gap-4">
                <span className="loading loading-spinner loading-lg text-primary"></span>
                <p className="text-base-content/70 text-lg">Loading bookings...</p>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="p-12 text-center">
                <div className="alert alert-error max-w-md mx-auto">
                  <AlertCircle className="w-6 h-6" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredBookings.length === 0 && (
              <div className="p-16 text-center text-base-content/50">
                <Car className="mx-auto w-16 h-16 mb-6 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
                <p>Try adjusting your filters or search terms to see results.</p>
              </div>
            )}

            {/* Table */}
            {!loading && !error && filteredBookings.length > 0 && (
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead className="bg-base-200">
                    <tr className="border-b border-base-300">
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">ID</th>
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">User</th>
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">Vehicle Type</th>
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">Vehicle Name</th>
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">Date</th>
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">Time</th>
                      <th className="text-xs font-semibold text-base-content/80 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map((booking, idx) => (
                      <BookingRow booking={booking} idx={idx} key={booking.id || idx} />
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

export default ManageBooking;