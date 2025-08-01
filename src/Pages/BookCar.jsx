import React, { useState } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserContext';

const BookCar = () => {
  const [selectedCar, setSelectedCar] = useState('');
  const [customCarName, setCustomCarName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useUser();

  const carOptions = [
    "Creta", "Hyundai Grand i10 Nios", "BYD Shark", "Kona Electric", "Nissan Magnite",
    "Suzuki Swift", "Tata Nexon", "Hyundai", "Hyundai Ioniq 5", "Kia", "Nissan",
    "Renault", "Tata Motors", "Tata Tiago", "TOYOTA", "Volkswagen", "2009 Hyundai Getz",
    "Honda", "Hyundai Grandeur", "Kia Niro EV", "Mahindra", "MERCEDES C-Class",
    "MG", "Peugeot", "Others"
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
        vehicleType: 'Car',
        vehicleName: selectedCar === 'Others' ? customCarName : selectedCar,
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
    setSelectedCar('');
    setCustomCarName('');
    setDate('');
    setTime('');
  };

  const carName = selectedCar === "Others" ? customCarName : selectedCar;

  return (
    <div className="min-h-screen bg-base-200">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary to-primary-focus text-primary-content">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Premium Car Wash Service</h1>
            <p className="text-xl opacity-90">Professional car detailing at your convenience</p>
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
                <h2 className="text-3xl font-bold text-base-content mb-2">Book Your Car Wash</h2>
                <p className="text-base-content/70">Schedule your professional car cleaning service</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Car Selection */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base">Select Your Car Model</span>
                    <span className="label-text-alt text-error">*</span>
                  </label>
                  <select
                    className="select select-bordered select-lg w-full focus:select-primary"
                    value={selectedCar}
                    onChange={(e) => setSelectedCar(e.target.value)}
                    required
                  >
                    <option value="" disabled>Choose your car model</option>
                    {carOptions.map((car, idx) => (
                      <option key={idx} value={car}>{car}</option>
                    ))}
                  </select>
                </div>

                {/* Custom Car Name */}
                {selectedCar === "Others" && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-base">Custom Car Name</span>
                      <span className="label-text-alt text-error">*</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered input-lg w-full focus:input-primary"
                      placeholder="Enter your car model name"
                      value={customCarName}
                      onChange={(e) => setCustomCarName(e.target.value)}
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
                  <li>• Complete exterior and interior cleaning</li>
                  <li>• Professional detailing equipment</li>
                  <li>• Eco-friendly cleaning products</li>
                  <li>• Satisfaction guarantee</li>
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
              
              <h3 className="font-bold text-2xl text-success mb-4">Appointment Confirmed!</h3>
              
              <div className="bg-base-200 rounded-lg p-4 mb-6">
                <div className="space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="font-medium">Vehicle:</span>
                    <span className="font-bold text-primary">{carName}</span>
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
                Your car wash appointment has been successfully scheduled. 
                We'll contact you shortly to confirm the details.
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

export default BookCar;