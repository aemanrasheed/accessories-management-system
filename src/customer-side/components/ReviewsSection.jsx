import { useState, useEffect, useRef } from "react";

function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true); // ADDED
  const [startIndex, setStartIndex] = useState(0);
  const sectionRef = useRef(null); // ADDED

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/reviews",
    )
      .then((res) => res.json())
      .then((data) => {
        setReviews(data);
        setLoading(false); // ADDED
      })
      .catch((err) => {
        console.log(err);
        setLoading(false); // ADDED
      });
  }, []);

  // ADDED: scroll fly-in observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current.classList.add("fly-in-visible");
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const currentReviews = reviews.slice(startIndex, startIndex + 3);

  return (
    // ADDED: fly-in class and ref
    <div className="reviews-section fly-in" ref={sectionRef}>
      <h2>Customers Reviews</h2>

      <div className="reviews-carousel">
        <div className="reviews-grid">
          {/* ADDED: skeleton cards when loading, empty message when no reviews */}
          {loading ? (
            Array(3)
              .fill(0)
              .map((_, i) => (
                <div className="review-card-skeleton" key={i}>
                  <div className="skeleton-review-header">
                    <div className="skeleton skeleton-avatar" />
                    <div className="skeleton-meta">
                      <div className="skeleton skeleton-line medium" />
                      <div className="skeleton skeleton-line short" />
                    </div>
                  </div>
                  <div className="skeleton skeleton-line short" />
                  <div className="skeleton skeleton-line" />
                  <div className="skeleton skeleton-line" />
                  <div className="skeleton skeleton-line medium" />
                </div>
              ))
          ) : reviews.length === 0 ? (
            <p
              style={{
                textAlign: "center",
                color: "#999",
                padding: "20px",
                gridColumn: "1/-1",
              }}
            >
              No reviews yet!
            </p>
          ) : (
            currentReviews.map((review) => (
              <div className="review-card" key={review._id}>
                <div className="review-card-header">
                  <div className="review-card-left">
                    <div className="review-avatar-circle">
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="review-card-meta">
                      <p className="review-name">{review.name}</p>
                      <p className="review-date">
                        {new Date(review.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="star-display">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={
                          star <= review.stars ? "star filled" : "star"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <div className="review-tags-row">
                  <span className="review-product-tag">
                    {review.productCategory}
                  </span>
                  <strong>{review.productName}</strong>
                </div>

                <p className="review-text">"{review.comment}"</p>
              </div>
            ))
          )}
        </div>

        {!loading && reviews.length > 0 && (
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
        )}
      </div>
    </div>
  );
}
export default ReviewsSection;
