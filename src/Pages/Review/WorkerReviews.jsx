import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../../context/UserContext';

const WorkerReviews = () => {
  const { user } = useUser();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  });
  const [filter, setFilter] = useState('all'); // all, recent, high, low
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWorkerReviews();
  }, [user.id]);

  const fetchWorkerReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/reviews/worker/${user.id}`);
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
    
    switch (filter) {
      case 'recent':
        filtered = filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10);
        break;
      case 'high':
        filtered = filtered.filter(review => review.rating >= 4);
        break;
      case 'low':
        filtered = filtered.filter(review => review.rating <= 2);
        break;
      default:
        filtered = filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    
    return filtered;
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
      <h1 className="text-3xl font-semibold mb-6">My Performance Reviews</h1>

      {error && (
        <div className="alert alert-error mb-4">
          <span>{error}</span>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Reviews */}
        <div className="stat bg-base-100 shadow-lg rounded-lg">
          <div className="stat-figure text-primary">
            <div className="text-3xl">📊</div>
          </div>
          <div className="stat-title">Total Reviews</div>
          <div className="stat-value text-primary">{stats.totalReviews}</div>
          <div className="stat-desc">Reviews received</div>
        </div>

        {/* Average Rating */}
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

        {/* Rating Distribution */}
        <div className="stat bg-base-100 shadow-lg rounded-lg">
          <div className="stat-title">Rating Distribution</div>
          <div className="stat-value text-sm">
            {Object.entries(stats.ratingDistribution).map(([rating, count]) => (
              <div key={rating} className="flex justify-between items-center">
                <span>{rating}⭐</span>
                <span className="badge badge-outline">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="tabs tabs-boxed mb-6">
        <button 
          className={`tab ${filter === 'all' ? 'tab-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Reviews
        </button>
        <button 
          className={`tab ${filter === 'recent' ? 'tab-active' : ''}`}
          onClick={() => setFilter('recent')}
        >
          Recent (10)
        </button>
        <button 
          className={`tab ${filter === 'high' ? 'tab-active' : ''}`}
          onClick={() => setFilter('high')}
        >
          High Ratings (4-5⭐)
        </button>
        <button 
          className={`tab ${filter === 'low' ? 'tab-active' : ''}`}
          onClick={() => setFilter('low')}
        >
          Low Ratings (1-2⭐)
        </button>
      </div>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🌟</div>
          <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
          <p className="text-gray-600">
            You haven't received any reviews yet. Complete more appointments to start receiving feedback!
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {getFilteredReviews().map((review) => (
            <div key={review.id} className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {renderStars(review.rating)}
                      <span className={`font-semibold ${getRatingColor(review.rating)}`}>
                        {review.rating}/5
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                    
                    {/* Customer Info */}
                    <div className="bg-base-200 p-3 rounded-lg mb-3">
                      <p className="text-sm">
                        <strong>Customer:</strong> {review.user?.firstName} {review.user?.lastName}
                      </p>
                      <p className="text-sm">
                        <strong>Vehicle:</strong> {review.appointment?.vehicleType} - {review.appointment?.vehicleName}
                      </p>
                      <p className="text-sm">
                        <strong>Service Date:</strong> {review.appointment?.date} at {review.appointment?.time}
                      </p>
                    </div>
                    
                    {/* Review Comment */}
                    <div className="mb-3">
                      <h4 className="font-semibold mb-2">Customer Feedback:</h4>
                      <p className="text-gray-700 italic">"{review.comment}"</p>
                    </div>
                    
                    {/* Review Image */}
                    {review.image && (
                      <div className="mt-3">
                        <h5 className="font-semibold mb-2">Photo:</h5>
                        <img
                          src={`http://localhost:4000${review.image}`}
                          alt="Review"
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                  
                  {/* Rating Badge */}
                  <div className="ml-4">
                    <div className={`badge badge-lg ${review.rating >= 4 ? 'badge-success' : review.rating >= 3 ? 'badge-warning' : 'badge-error'}`}>
                      {review.rating}⭐
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Performance Insights */}
      {reviews.length > 0 && (
        <div className="mt-8 p-6 bg-base-200 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Performance Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Strengths:</h4>
              <ul className="list-disc list-inside text-sm text-gray-700">
                {stats.averageRating >= 4.5 && <li>Excellent overall performance</li>}
                {stats.ratingDistribution[5] > stats.totalReviews * 0.6 && <li>Consistently high ratings</li>}
                {stats.totalReviews >= 10 && <li>Good customer engagement</li>}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Areas for Improvement:</h4>
              <ul className="list-disc list-inside text-sm text-gray-700">
                {stats.averageRating < 3.5 && <li>Focus on service quality</li>}
                {stats.ratingDistribution[1] + stats.ratingDistribution[2] > 0 && <li>Address low rating feedback</li>}
                {stats.totalReviews < 5 && <li>Encourage more customer feedback</li>}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkerReviews;