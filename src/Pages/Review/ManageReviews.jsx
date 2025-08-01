import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../../context/UserContext';

const ManageReviews = () => {
  const { user } = useUser();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    rating: 'all',
    user: '',
    worker: '',
    dateFrom: '',
    dateTo: ''
  });
  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchAllReviews();
  }, []);

  const fetchAllReviews = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/reviews/admin/all');
      const reviewsData = res.data.data || [];
      setReviews(reviewsData);
      calculateStats(reviewsData);
    } catch (err) {
      setError('Failed to fetch reviews');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (reviewsData) => {
    if (reviewsData.length === 0) {
      setStats({
        totalReviews: 0,
        averageRating: 0,
        ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      });
      return;
    }

    const totalReviews = reviewsData.length;
    const totalRating = reviewsData.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = (totalRating / totalReviews).toFixed(1);
    
    const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviewsData.forEach(review => {
      ratingDistribution[review.rating]++;
    });

    setStats({
      totalReviews,
      averageRating: parseFloat(averageRating),
      ratingDistribution
    });
  };

  const getFilteredReviews = () => {
    let filtered = [...reviews];
    
    // Filter by rating
    if (filters.rating !== 'all') {
      filtered = filtered.filter(review => review.rating === parseInt(filters.rating));
    }
    
    // Filter by user name
    if (filters.user) {
      filtered = filtered.filter(review => 
        `${review.user?.firstName} ${review.user?.lastName}`.toLowerCase().includes(filters.user.toLowerCase())
      );
    }
    
    // Filter by worker name
    if (filters.worker) {
      filtered = filtered.filter(review => 
        `${review.worker?.firstName} ${review.worker?.lastName}`.toLowerCase().includes(filters.worker.toLowerCase())
      );
    }
    
    // Filter by date range
    if (filters.dateFrom) {
      filtered = filtered.filter(review => 
        new Date(review.createdAt) >= new Date(filters.dateFrom)
      );
    }
    
    if (filters.dateTo) {
      filtered = filtered.filter(review => 
        new Date(review.createdAt) <= new Date(filters.dateTo + 'T23:59:59')
      );
    }
    
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      rating: 'all',
      user: '',
      worker: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await axios.delete(`http://localhost:4000/api/reviews/admin/${reviewId}`);
      setSuccess('Review deleted successfully!');
      setDeleteConfirm(null);
      fetchAllReviews(); // Refresh the list
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete review');
      setDeleteConfirm(null);
    }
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

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-green-600';
    if (rating >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredReviews = getFilteredReviews();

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
      <h1 className="text-3xl font-semibold mb-6">Manage Reviews</h1>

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

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat bg-base-100 shadow-lg rounded-lg">
          <div className="stat-figure text-primary">
            <div className="text-3xl">📊</div>
          </div>
          <div className="stat-title">Total Reviews</div>
          <div className="stat-value text-primary">{stats.totalReviews}</div>
          <div className="stat-desc">System-wide reviews</div>
        </div>

        <div className="stat bg-base-100 shadow-lg rounded-lg">
          <div className="stat-figure text-secondary">
            <div className="text-3xl">⭐</div>
          </div>
          <div className="stat-title">Average Rating</div>
          <div className={`stat-value ${getRatingColor(stats.averageRating)}`}>
            {stats.averageRating || 'N/A'}
          </div>
          <div className="stat-desc">
            {stats.averageRating > 0 && renderStars(Math.round(stats.averageRating))}
          </div>
        </div>

        <div className="stat bg-base-100 shadow-lg rounded-lg">
          <div className="stat-title">Filtered Results</div>
          <div className="stat-value text-accent">{filteredReviews.length}</div>
          <div className="stat-desc">of {stats.totalReviews} total</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card bg-base-100 shadow-lg mb-6">
        <div className="card-body">
          <h2 className="card-title mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Rating Filter */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Rating</span>
              </label>
              <select
                name="rating"
                value={filters.rating}
                onChange={handleFilterChange}
                className="select select-bordered"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>

            {/* User Filter */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Customer</span>
              </label>
              <input
                type="text"
                name="user"
                value={filters.user}
                onChange={handleFilterChange}
                placeholder="Search by customer name"
                className="input input-bordered"
              />
            </div>

            {/* Worker Filter */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Worker</span>
              </label>
              <input
                type="text"
                name="worker"
                value={filters.worker}
                onChange={handleFilterChange}
                placeholder="Search by worker name"
                className="input input-bordered"
              />
            </div>

            {/* Date From */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">From Date</span>
              </label>
              <input
                type="date"
                name="dateFrom"
                value={filters.dateFrom}
                onChange={handleFilterChange}
                className="input input-bordered"
              />
            </div>

            {/* Date To */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">To Date</span>
              </label>
              <input
                type="date"
                name="dateTo"
                value={filters.dateTo}
                onChange={handleFilterChange}
                className="input input-bordered"
              />
            </div>
          </div>
          
          <div className="card-actions justify-end mt-4">
            <button onClick={clearFilters} className="btn btn-outline">
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      {filteredReviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">
            {reviews.length === 0 ? 'No Reviews Found' : 'No Reviews Match Filters'}
          </h3>
          <p className="text-gray-600">
            {reviews.length === 0 
              ? 'No reviews have been submitted yet.' 
              : 'Try adjusting your filters to see more results.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredReviews.map((review) => (
            <div key={review.id} className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {renderStars(review.rating)}
                      <span className={`font-semibold ${getRatingColor(review.rating)}`}>
                        {review.rating}/5
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(review.createdAt)}
                      </span>
                      <div className={`badge ${
                        review.rating >= 4 ? 'badge-success' : 
                        review.rating >= 3 ? 'badge-warning' : 'badge-error'
                      }`}>
                        {review.rating >= 4 ? 'Positive' : 
                         review.rating >= 3 ? 'Neutral' : 'Negative'}
                      </div>
                    </div>
                    
                    {/* Review Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-base-200 p-3 rounded-lg">
                        <h4 className="font-semibold mb-2">Customer & Service</h4>
                        <p className="text-sm">
                          <strong>Customer:</strong> {review.user?.firstName} {review.user?.lastName}
                        </p>
                        <p className="text-sm">
                          <strong>Worker:</strong> {review.worker?.firstName} {review.worker?.lastName}
                        </p>
                        <p className="text-sm">
                          <strong>Vehicle:</strong> {review.appointment?.vehicleType} - {review.appointment?.vehicleName}
                        </p>
                        <p className="text-sm">
                          <strong>Service Date:</strong> {review.appointment?.date} at {review.appointment?.time}
                        </p>
                      </div>
                      
                      <div className="bg-base-200 p-3 rounded-lg">
                        <h4 className="font-semibold mb-2">Review Details</h4>
                        <p className="text-sm">
                          <strong>Review ID:</strong> {review.id}
                        </p>
                        <p className="text-sm">
                          <strong>Appointment ID:</strong> {review.appointmentId}
                        </p>
                        <p className="text-sm">
                          <strong>Submitted:</strong> {formatDate(review.createdAt)}
                        </p>
                      </div>
                    </div>
                    
                    {/* Review Comment */}
                    <div className="mb-3">
                      <h4 className="font-semibold mb-2">Customer Feedback:</h4>
                      <p className="text-gray-700 italic bg-base-200 p-3 rounded-lg">
                        "{review.comment}"
                      </p>
                    </div>
                    
                    {/* Review Image */}
                    {review.image && (
                      <div className="mt-3">
                        <h5 className="font-semibold mb-2">Attached Image:</h5>
                        <img
                          src={`http://localhost:4000${review.image}`}
                          alt="Review"
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="ml-4 flex flex-col gap-2">
                    <div className={`badge badge-lg ${
                      review.rating >= 4 ? 'badge-success' : 
                      review.rating >= 3 ? 'badge-warning' : 'badge-error'
                    }`}>
                      {review.rating}⭐
                    </div>
                    
                    {deleteConfirm === review.id ? (
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => handleDeleteReview(review.id)}
                          className="btn btn-error btn-sm"
                        >
                          Confirm Delete
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          className="btn btn-outline btn-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(review.id)}
                        className="btn btn-error btn-outline btn-sm"
                      >
                        Delete Review
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageReviews;