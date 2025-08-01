import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Reviews = ({ limit = 6, showTitle = true, className = '' }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPublicReviews();
  }, [limit]);

  const fetchPublicReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/reviews/public?limit=${limit}`);
      const data = res.data;
      setReviews(data.reviews || []);
      setStats({
        totalReviews: data.totalReviews || 0,
        averageRating: data.averageRating || 0
      });
    } catch (err) {
      setError('Failed to load reviews');
      setReviews([]);
    } finally {
      setLoading(false);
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
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className={`p-6 ${className}`}>
        <div className="flex justify-center items-center h-32">
          <div className="loading loading-spinner loading-lg"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`p-6 ${className}`}>
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 ${className}`}>
      {showTitle && (
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Customer Reviews</h2>
          <div className="flex justify-center items-center gap-4 mb-2">
            <div className="flex items-center gap-2">
              {renderStars(Math.round(stats.averageRating))}
              <span className="text-xl font-semibold">{stats.averageRating.toFixed(1)}</span>
            </div>
            <div className="divider divider-horizontal"></div>
            <span className="text-gray-600">
              Based on {stats.totalReviews} review{stats.totalReviews !== 1 ? 's' : ''}
            </span>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See what our customers are saying about our vehicle wash services. 
            Real reviews from real customers who trust us with their vehicles.
          </p>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⭐</div>
          <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
          <p className="text-gray-600">
            Be the first to leave a review and help others discover our services!
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
                <div className="card-body">
                  {/* Rating and Date */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      {renderStars(review.rating)}
                      <span className="font-semibold text-orange-600">{review.rating}/5</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div className="mb-3">
                    <h4 className="font-semibold text-lg">
                      {review.user?.firstName} {review.user?.lastName?.charAt(0)}.
                    </h4>
                    <p className="text-sm text-gray-600">
                      {review.appointment?.vehicleType} - {review.appointment?.vehicleName}
                    </p>
                  </div>

                  {/* Review Comment */}
                  <div className="mb-4">
                    <p className="text-gray-700 italic">
                      "{truncateText(review.comment)}"
                    </p>
                  </div>

                  {/* Review Image */}
                  {review.image && (
                    <div className="mb-3">
                      <img
                        src={`http://localhost:4000${review.image}`}
                        alt="Review"
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {/* Service Date */}
                  <div className="text-xs text-gray-500">
                    Service completed: {review.appointment?.date}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          {showTitle && (
            <div className="text-center mt-8">
              <div className="bg-base-200 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Ready to Experience Our Service?</h3>
                <p className="text-gray-600 mb-4">
                  Join hundreds of satisfied customers who trust us with their vehicles.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="/book-car" className="btn btn-primary">
                    Book Car Wash
                  </a>
                  <a href="/book-bike" className="btn btn-outline btn-primary">
                    Book Bike Wash
                  </a>
                  <a href="/book-other" className="btn btn-outline">
                    Other Vehicles
                  </a>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Reviews;