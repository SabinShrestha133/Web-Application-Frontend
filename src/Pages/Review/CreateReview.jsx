import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useUser } from '../../context/UserContext';

const CreateReview = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const location = useLocation();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchAppointment = async () => {
      if (!appointmentId) {
        setError('No appointment ID provided');
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:4000/api/appointments/${appointmentId}`);
        const appointmentData = res.data.data;
        
        // Check if appointment belongs to current user and is completed
        if (appointmentData.userId !== user.id) {
          setError('You can only review your own appointments');
          setLoading(false);
          return;
        }
        
        if (appointmentData.status !== 'completed') {
          setError('You can only review completed appointments');
          setLoading(false);
          return;
        }
        
        setAppointment(appointmentData);
      } catch (err) {
        setError('Failed to fetch appointment details');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointment();
  }, [appointmentId, user.id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const reviewData = new FormData();
      reviewData.append('appointmentId', appointmentId);
      reviewData.append('userId', user.id);
      reviewData.append('rating', formData.rating);
      reviewData.append('comment', formData.comment);
      
      if (formData.image) {
        reviewData.append('image', formData.image);
      }

      await axios.post('http://localhost:4000/api/reviews', reviewData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setSuccess('Review submitted successfully!');
      setTimeout(() => {
        navigate('/user/my-reviews');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg"></div>
        </div>
      </div>
    );
  }

  if (error && !appointment) {
    return (
      <div className="p-6">
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
        <button 
          onClick={() => navigate('/user/appointments')}
          className="btn btn-primary mt-4"
        >
          Back to Appointments
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-semibold mb-6">Leave a Review</h1>
      
      {/* Appointment Details */}
      {appointment && (
        <div className="card bg-base-100 shadow-lg mb-6">
          <div className="card-body">
            <h2 className="card-title">Appointment Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p><strong>Vehicle:</strong> {appointment.vehicleType} - {appointment.vehicleName}</p>
                <p><strong>Date:</strong> {appointment.date}</p>
              </div>
              <div>
                <p><strong>Time:</strong> {appointment.time}</p>
                <p><strong>Status:</strong> 
                  <span className="badge badge-success ml-2">{appointment.status}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Form */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Rating */}
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Rating *</span>
              </label>
              <div className="rating rating-lg">
                {[1, 2, 3, 4, 5].map((star) => (
                  <input
                    key={star}
                    type="radio"
                    name="rating"
                    value={star}
                    className="mask mask-star-2 bg-orange-400"
                    checked={formData.rating === star}
                    onChange={(e) => setFormData(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Selected: {formData.rating} star{formData.rating !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Comment */}
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Comment *</span>
              </label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                className="textarea textarea-bordered h-32"
                placeholder="Share your experience with the service..."
                required
              />
            </div>

            {/* Image Upload */}
            <div className="form-control mb-6">
              <label className="label">
                <span className="label-text font-semibold">Image (Optional)</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="file-input file-input-bordered w-full"
              />
              {imagePreview && (
                <div className="mt-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="alert alert-error mb-4">
                <span>{error}</span>
              </div>
            )}
            
            {success && (
              <div className="alert alert-success mb-4">
                <span>{success}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={submitting || !formData.comment.trim()}
                className="btn btn-primary flex-1"
              >
                {submitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Submitting...
                  </>
                ) : (
                  'Submit Review'
                )}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/user/appointments')}
                className="btn btn-outline"
                disabled={submitting}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateReview;