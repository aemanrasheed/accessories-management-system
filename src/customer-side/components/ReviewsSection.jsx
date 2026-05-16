import { useState, useEffect } from "react";


function ReviewsSection() {
    // CHANGED: fetch all reviews from backend
  const [reviews, setReviews] = useState([])
  const [startIndex, setStartIndex] = useState(0)

    // ADDED: fetch all reviews from backend when page loads
  useEffect(() => {
    fetch('http://localhost:5000/api/reviews')
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.log(err))
  }, [])

    if (reviews.length === 0) {
    return (
      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
          No reviews yet!
        </p>
      </div>
    )
  }
  const currentReviews = reviews.slice(startIndex, startIndex + 3)

  return (
    <div className="reviews-section">
      <h2>Customers Reviews</h2>

      <div className="reviews-carousel">
        <div className="reviews-grid">
          {currentReviews.map((review) => (
            <div className="review-card" key={review.id}>
              <div className="star-display">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= review.stars ? "star filled" : "star"}>★</span>
                ))}
              </div>
              <p className="review-text">{review.comment}</p>
              <p className="review-name">— {review.name}</p>
            </div>
          ))}
        </div>

        <div className="reviews-pagination">
          <button
            onClick={() => setStartIndex(startIndex - 1)}
            disabled={startIndex === 0}
          >
            ‹
          </button>
          <button
            onClick={() => setStartIndex(startIndex + 1)}
            disabled={startIndex + 3 >= reviews.length}
          >
            ›
          </button>
        </div>

      </div>
    </div>
  )
}

export default ReviewsSection