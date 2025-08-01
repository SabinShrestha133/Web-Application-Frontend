import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Homepage() {
  const navigate = useNavigate();
  const { user } = useUser();
  const vehicles = [
    { name: 'Bike', icon: '🏍️', route: '/book-bike', description: 'Quick & efficient bike services' },
    { name: 'Car', icon: '🚗', route: '/book-car', description: 'Professional car maintenance' },
    { name: 'Others', icon: '🛺', route: '/book-other', description: 'Specialized vehicle services' },
  ];

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !user.id) return;
    setLoading(true);
    axios.get(`http://localhost:4000/api/appointments/user/${user.id}`)
      .then(res => {
        // Filter for last 24 hours
        const now = new Date();
        const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        const filtered = (res.data.data || []).filter(appt => {
          const apptDate = new Date(appt.date + 'T' + (appt.time || '00:00'));
          return apptDate >= last24h && apptDate <= now;
        });
        setAppointments(filtered);
      })
      .catch(() => setAppointments([]))
      .finally(() => setLoading(false));
  }, [user]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed': return 'badge-success';
      case 'confirmed': return 'badge-info';
      case 'pending': return 'badge-warning';
      default: return 'badge-error';
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <div className="hero bg-base-100 py-16">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-base-content">Vehicle Service Center</h1>
            <p className="py-6 text-base-content/70">
              Professional vehicle servicing and maintenance solutions for all your transportation needs.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Service Selection */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-base-content">Book Your Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle.name}
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group border hover:border-primary"
                onClick={() => navigate(vehicle.route)}
              >
                <div className="card-body items-center text-center p-8">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {vehicle.icon}
                  </div>
                  <h3 className="card-title text-xl mb-2 group-hover:text-primary transition-colors">
                    {vehicle.name}
                  </h3>
                  <p className="text-base-content/60 text-sm mb-4">{vehicle.description}</p>
                  <div className="card-actions">
                    <button className="btn btn-primary btn-sm group-hover:btn-outline">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>



        {/* Recent Appointments */}
        <div className="max-w-4xl mx-auto">
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-6 justify-center">
                Recent Appointments
                <div className="badge badge-neutral">Last 24 Hours</div>
              </h2>
              
              {loading ? (
                <div className="flex justify-center items-center py-12">
                  <span className="loading loading-spinner loading-md"></span>
                  <span className="ml-2">Loading appointments...</span>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  {appointments.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4 opacity-50">📅</div>
                      <h3 className="text-lg font-semibold mb-2">No Recent Appointments</h3>
                      <p className="text-base-content/60">
                        You haven't had any appointments in the last 24 hours.
                      </p>
                    </div>
                  ) : (
                    <table className="table table-zebra w-full">
                      <thead>
                        <tr>
                          <th className="text-center">#</th>
                          <th>Date</th>
                          <th>Time</th>
                          <th className="text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map((appt, idx) => (
                          <tr key={appt.id} className="hover">
                            <td className="text-center font-mono">{String(idx + 1).padStart(2, '0')}</td>
                            <td className="font-semibold">{appt.date}</td>
                            <td className="font-mono">{appt.time || 'Not specified'}</td>
                            <td className="text-center">
                              <div className={`badge ${getStatusBadgeClass(appt.status)} badge-sm`}>
                                {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}