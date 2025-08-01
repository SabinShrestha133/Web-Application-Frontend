import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import axios from 'axios';

const Settings = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    address: '',
    phone: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        firstname: user.firstname || '',
        lastname: user.lastname || '',
        address: user.address || '',
        phone: user.phone || '',
        email: user.email || ''
      });
      setLoading(false);
    }
  }, [user]);

  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.firstname.trim()) {
      newErrors.firstname = 'First name is required';
    }

    if (!formData.lastname.trim()) {
      newErrors.lastname = 'Last name is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setErrors({});

    if (!validateForm()) {
      setSubmitting(false);
      return;
    }

    try {
      // Update profile via API
      await axios.put(`http://localhost:4000/api/users/${user.id}`, formData);
      
      // Log the updated profile object
      console.log('Updated Profile:', formData);
      
      setSuccess('Profile updated successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to update profile:', err);
      setErrors({ submit: err.response?.data?.message || 'Failed to update profile' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Please log in to access settings</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-base-content mb-2">
              {user.role === 'worker' ? 'Update Worker Profile' : 'Update User Profile'}
            </h1>
            <p className="text-base-content/70">
              Update your personal information and contact details
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="alert alert-success mb-6">
              <span>{success}</span>
            </div>
          )}

          {/* Error Message */}
          {errors.submit && (
            <div className="alert alert-error mb-6">
              <span>{errors.submit}</span>
            </div>
          )}

          {/* Profile Form */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name and Last Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">First Name *</span>
                    </label>
                    <input
                      type="text"
                      name="firstname"
                      value={formData.firstname}
                      onChange={handleInputChange}
                      className={`input input-bordered w-full ${
                        errors.firstname ? 'input-error' : ''
                      }`}
                      placeholder="Enter your first name"
                    />
                    {errors.firstname && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.firstname}</span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Last Name *</span>
                    </label>
                    <input
                      type="text"
                      name="lastname"
                      value={formData.lastname}
                      onChange={handleInputChange}
                      className={`input input-bordered w-full ${
                        errors.lastname ? 'input-error' : ''
                      }`}
                      placeholder="Enter your last name"
                    />
                    {errors.lastname && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.lastname}</span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Address *</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`textarea textarea-bordered w-full ${
                      errors.address ? 'textarea-error' : ''
                    }`}
                    placeholder="Enter your full address"
                    rows="3"
                  />
                  {errors.address && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.address}</span>
                    </label>
                  )}
                </div>

                {/* Phone Number and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Phone Number *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`input input-bordered w-full ${
                        errors.phone ? 'input-error' : ''
                      }`}
                      placeholder="Enter 10-digit phone number"
                    />
                    {errors.phone && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.phone}</span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Email Address *</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`input input-bordered w-full ${
                        errors.email ? 'input-error' : ''
                      }`}
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.email}</span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="form-control pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-full"
                  >
                    {submitting ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Updating...
                      </>
                    ) : (
                      'Update Profile'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-base-content/60">
              All fields marked with * are required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;