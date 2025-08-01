import React, { useState } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserContext';

const BookBike = () => {
  const [selectedBike, setSelectedBike] = useState('');
  const [customBikeName, setCustomBikeName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useUser();

  const bikeOptions = [
    "Pulsar 200NS", "Suzuki Gixxer", "TVS Apache RTR 200", "Yamaha FZ V2",
    "Bajaj Pulsar 220F", "TVS Apache RTR 160 4V", "TVS Raider", "Yamaha YZF-R15",
    "Bajaj Avenger 160 Street", "Bajaj Pulsar NS 160 ABS", "Hero Xpulse", "Honda",
    "Honda CB Hornet 160R", "Bajaj Pulsar N250", "TVS Apache RR 310", "Honda NX 200","Pulsar 150",
    "Others"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !user.id) {
      alert('You must be logged in to book an appointment.');
      return;
    }
    
    setIsLoading(true);
    try {
      await axios.post('http://localhost:4000/api/appointments', {
        userId: user.id,
        vehicleType: 'Bike',
        vehicleName: selectedBike === 'Others' ? customBikeName : selectedBike,
        date,
        time,
        status: 'Pending',
      });
      setShowModal(true);
    } catch (err) {
      alert('Failed to book appointment.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedBike('');
    setCustomBikeName('');
    setDate('');
    setTime('');
  };

  const bikeName = selectedBike === "Others" ? customBikeName : selectedBike;

  return (
    <div className="min-h-screen bg-base-200">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary to-primary-focus text-primary-content">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Professional Bike Wash Service</h1>
            <p className="text-xl opacity-90">Book your appointment with ease and confidence</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Booking Card */}
          <div className="card bg-base-100 shadow-2xl border border-base-300">
            <div className="card-body p-8">
              {/* Card Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-content" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-base-content mb-2">Book Your Bike Wash</h2>
                <p className="text-base-content/70">Fill in the details below to schedule your appointment</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Bike Selection */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base">Select Your Bike Model</span>
                    <span className="label-text-alt text-error">*</span>
                  </label>
                  <select
                    className="select select-bordered select-lg w-full focus:select-primary"
                    value={selectedBike}
                    onChange={(e) => setSelectedBike(e.target.value)}
                    required
                  >
                    <option value="" disabled>Choose your bike model</option>
                    {bikeOptions.map((bike, idx) => (
                      <option key={idx} value={bike}>{bike}</option>
                    ))}
                  </select>
                </div>

                {/* Custom Bike Name */}
                {selectedBike === "Others" && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-base">Custom Bike Name</span>
                      <span className="label-text-alt text-error">*</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered input-lg w-full focus:input-primary"
                      placeholder="Enter your bike model name"
                      value={customBikeName}
                      onChange={(e) => setCustomBikeName(e.target.value)}
                      required
                    />
                  </div>
                )}

                {/* Date and Time Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-base">Select Date</span>
                      <span className="label-text-alt text-error">*</span>
                    </label>
                    <input
                      type="date"
                      className="input input-bordered input-lg w-full focus:input-primary"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-base">Select Time</span>
                      <span className="label-text-alt text-error">*</span>
                    </label>
                    <input
                      type="time"
                      className="input input-bordered input-lg w-full focus:input-primary"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="form-control mt-8">
                  <button 
                    type="submit" 
                    className={`btn btn-primary btn-lg w-full ${isLoading ? 'loading' : ''}`}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Booking Appointment...' : 'Book Appointment'}
                  </button>
                </div>
              </form>

              {/* Additional Info */}
              <div className="divider my-8"></div>
              <div className="bg-base-200 rounded-lg p-4">
                <h3 className="font-semibold text-base-content mb-2">Service Information</h3>
                <ul className="text-sm text-base-content/70 space-y-1">
                  <li>• Professional bike washing service</li>
                  <li>• Experienced technicians</li>
                  <li>• Quality guaranteed</li>
                  <li>• Appointment confirmation via email</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-md">
            <div className="text-center">
              {/* Success Icon */}
              <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-success-content" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h3 className="font-bold text-2xl text-success mb-4">Appointment Booked Successfully!</h3>
              
              <div className="bg-base-200 rounded-lg p-4 mb-6">
                <div className="space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="font-medium">Vehicle:</span>
                    <span className="font-bold text-primary">{bikeName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Date:</span>
                    <span className="font-bold">{new Date(date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Time:</span>
                    <span className="font-bold">{time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Status:</span>
                    <span className="badge badge-warning">Pending</span>
                  </div>
                </div>
              </div>
              
              <p className="text-base-content/70 mb-6">
                Your appointment has been submitted and is pending confirmation. 
                You will receive a notification once confirmed.
              </p>
            </div>
            
            <div className="modal-action justify-center">
              <button onClick={handleClose} className="btn btn-primary btn-wide">
                Close
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={handleClose}></div>
        </dialog>
      )}
    </div>
  );
};

export default BookBike;