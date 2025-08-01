import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUser } from '../../context/UserContext';

const MyReview = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingReview, setEditingReview] = useState(null);
  const [editFormData, setEditFormData] = useState({
    rating: 5,
    comment: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  });

  useEffect(() => {
    fetchMyReviews();
  }, [user.id]);

  const fetchMyReviews = async (page = 1) => {
    try {
      const res = await axios.get(`http://localhost:4000/api/reviews/user?page=${page}&limit=10`);
      setReviews(res.data.data || []);
      setPagination(res.data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 10
      });
    } catch (err) {
      setError('Failed to fetch your reviews');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review.id);
    setEditFormData({
      rating: review.rating,
      comment: review.comment
    });
    setError('');
    setSuccess('');
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
    setEditFormData({ rating: 5, comment: '' });
    setError('');
  };

  const handleUpdateReview = async (reviewId) => {
    try {
      await axios.put(`http://localhost:4000/api/reviews/${reviewId}`, {
        rating: editFormData.rating,
        comment: editFormData.comment
      });
      
      setSuccess('Review updated successfully!');
      setEditingReview(null);
      fetchMyReviews(pagination.currentPage); // Refresh the list
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update review');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:4000/api/reviews/${reviewId}`);
      setSuccess('Review deleted successfully!');
      fetchMyReviews(pagination.currentPage); // Refresh the list
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete review');
    }
  };

  const handlePageChange = (page) => {
    fetchMyReviews(page);
  };

  const renderStars = (rating) => {
    return (
      <div className="rating rating-sm">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`mask mask-star-2 ${
              star <= rating ? 'bg-orange-400' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">My Reviews</h1>
        <button
          onClick={() => navigate('/user/appointments')}
          className="btn btn-primary"
        >
          View Appointments
        </button>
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

      {reviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
          <p className="text-gray-600 mb-4">
            You haven't submitted any reviews yet. Complete an appointment to leave your first review!
          </p>
          <button
            onClick={() => navigate('/user/appointments')}
            className="btn btn-primary"
          >
            View My Appointments
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="card bg-base-100 shadow-lg">
                <div className="card-body">
                  {editingReview === review.id ? (
                    // Edit Mode
                    <div>
                      <h3 className="card-title mb-4">Edit Review</h3>
                      
                      {/* Appointment Info */}
                      <div className="bg-base-200 p-4 rounded-lg mb-4">
                        <p><strong>Vehicle:</strong> {review.appointment?.vehicleType} - {review.appointment?.vehicleName}</p>
                        <p><strong>Date:</strong> {review.appointment?.date} at {review.appointment?.time}</p>
                      </div>

                      {/* Edit Form */}
                      <div className="form-control mb-4">
                        <label className="label">
                          <span className="label-text font-semibold">Rating</span>
                        </label>
                        <div className="rating rating-lg">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <input
                              key={star}
                              type="radio"
                              name={`edit-rating-${review.id}`}
                              value={star}
                              className="mask mask-star-2 bg-orange-400"
                              checked={editFormData.rating === star}
                              onChange={(e) => setEditFormData(prev => ({ 
                                ...prev, 
                                rating: parseInt(e.target.value) 
                              }))}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="form-control mb-4">
                        <label className="label">
                          <span className="label-text font-semibold">Comment</span>
                        </label>
                        <textarea
                          value={editFormData.comment}
                          onChange={(e) => setEditFormData(prev => ({ 
                            ...prev, 
                            comment: e.target.value 
                          }))}
                          className="textarea textarea-bordered h-24"
                          placeholder="Update your review..."
                          required
                        />
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateReview(review.id)}
                          className="btn btn-primary btn-sm"
                          disabled={!editFormData.comment.trim()}
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn btn-outline btn-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {renderStars(review.rating)}
                            <span className="text-sm text-gray-500">
                              {formatDate(review.createdAt)}
                            </span>
                          </div>
                          
                          {/* Appointment Info */}
                          <div className="bg-base-200 p-3 rounded-lg mb-3">
                            <p className="text-sm">
                              <strong>Vehicle:</strong> {review.appointment?.vehicleType} - {review.appointment?.vehicleName}
                            </p>
                            <p className="text-sm">
                              <strong>Service Date:</strong> {review.appointment?.date} at {review.appointment?.time}
                            </p>
                          </div>
                          
                          <p className="text-gray-700">{review.comment}</p>
                          
                          {review.image && (
                              <img
                                src={`http://localhost:4000${review.image}`}
                                alt="Review"
                                className="w-32 h-32 object-cover rounded-lg"
                              />
                          )}
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => handleEdit(review)}
                            className="btn btn-outline btn-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteReview(review.id)}
                            className="btn btn-error btn-outline btn-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center mt-6">
              <div className="join">
                <button
                  className="join-item btn"
                  disabled={pagination.currentPage === 1}
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                >
                  «
                </button>
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`join-item btn ${page === pagination.currentPage ? 'btn-active' : ''}`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                ))}
                <button
                  className="join-item btn"
                  disabled={pagination.currentPage === pagination.totalPages}
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                >
                  »
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyReview;