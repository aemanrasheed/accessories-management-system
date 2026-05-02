const reviews = [
  {
    id: 1,
    name: "Sara K.",
    review: "Absolutely love my pearl bow! The quality is amazing.",
    stars: "⭐⭐⭐⭐⭐",
  },
  {
    id: 2,
    name: "Hina M.",
    review: "The beaded bracelet is so pretty and well made. Will order again!",
    stars: "⭐⭐⭐⭐⭐",
  },
  {
    id: 3,
    name: "Fatima R.",
    review: "Got a custom locket and it exceeded my expectations!",
    stars: "⭐⭐⭐⭐⭐",
  },
];

function ReviewsSection() {
  return (
    <div className="reviews-section">
      <h2>What Our Customers Say</h2>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <p className="review-stars">{review.stars}</p>
            <p className="review-text">"{review.review}"</p>
            <p className="review-name">— {review.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReviewsSection;
