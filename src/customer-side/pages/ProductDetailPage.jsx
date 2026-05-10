import { useParams } from "react-router-dom";
import { useState } from "react";
import { products } from "../components/ProductSection";
import "../styles/ReviewsSection.css";
import "../styles/ProductDetailPage.css"

function StarRating({ value, onChange }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => onChange(star)}
          className={star <= value ? "star filled" : "star"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ProductDetailPage({ liked, toggleLike, addToCart }) {
  const { productId } = useParams();
  const product = products.find((p) => p.id === parseInt(productId));

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Sara K.",
      comment: "Absolutely love this! Great quality.",
      stars: 5,
    },
    { id: 2, name: "Hina M.", comment: "So pretty and well made!", stars: 5 },
    {
      id: 3,
      name: "Fatima R.",
      comment: "Got a custom locket and it exceeded my expectations!",
      stars: 4,
    },
    {
      id: 4,
      name: "Ayesha M.",
      comment: "Beautiful quality, will order again!",
      stars: 5,
    },
    { id: 5, name: "Zara K.", comment: "Loved it so much!", stars: 4 },
  ]);

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [stars, setStars] = useState(0);
  const [startIndex, setStartIndex] = useState(0);

  const currentReviews = reviews.slice(startIndex, startIndex + 3);

  function handleSubmit() {
    if (name === "" || comment === "" || stars === 0) return;
    setReviews([...reviews, { id: reviews.length + 1, name, comment, stars }]);
    setName("");
    setComment("");
    setStars(0);
  }

  if (!product) {
    return <h2 style={{ padding: "60px 90px" }}>Product not found!</h2>;
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail-top">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <p className="product-detail-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-price">Rs. {product.price}</p>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-detail-quantity">
            <label>Quantity:</label>
            <input type="number" defaultValue={1} min={1} />
          </div>
          <button
            className="product-detail-btn"
            onClick={() =>
              addToCart({
                // NEW - addToCart on click
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category,
              })
            }
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="heading-reviews">
        <h2>Share your Precious Reviews</h2>
        <div className="review-form">
          <h3>Write a Review</h3>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="Write your review here..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <div>
            <label>Your Rating:</label>
            <StarRating value={stars} onChange={setStars} />
          </div>
          <button onClick={handleSubmit}>Submit Review</button>
        </div>
      </div>

      <div className="product-reviews">
        <h2>Customer Reviews</h2>

        <div className="reviews-carousel">
          <div className="reviews-grid">
            {currentReviews.map((review) => (
              <div className="review-card" key={review.id}>
                <div className="star-display">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={star <= review.stars ? "star filled" : "star"}
                    >
                      ★
                    </span>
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
    </div>
  );
}

export default ProductDetailPage;
