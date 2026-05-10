import { useState } from "react";

const reviews = [
  { id: 1, name: "Sara K.", review: "Absolutely love my pearl bow! The quality is amazing.", stars: 5 },
  { id: 2, name: "Hina M.", review: "The beaded bracelet is so pretty and well made. Will order again!", stars: 5 },
  { id: 3, name: "Fatima R.", review: "Got a custom locket and it exceeded my expectations!", stars: 5 },
  { id: 4, name: "Ayesha M.", review: "Beautiful quality, will order again!", stars: 4 },
  { id: 5, name: "Zara K.", review: "Loved it so much, great packaging too!", stars: 5 },
  { id: 6, name: "Sana R.", review: "Amazing handcrafted pieces, very elegant!", stars: 4 },
]

function ReviewsSection() {
  const [startIndex, setStartIndex] = useState(0)

  const currentReviews = reviews.slice(startIndex, startIndex + 3)

  return (
    <div className="reviews-section">
      <h2>What Our Customers Say</h2>

      <div className="reviews-carousel">
        <div className="reviews-grid">
          {currentReviews.map((review) => (
            <div className="review-card" key={review.id}>
              <div className="star-display">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= review.stars ? "star filled" : "star"}>★</span>
                ))}
              </div>
              <p className="review-text">{review.review}</p>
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