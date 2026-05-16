import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/ReviewsSection.css";
import "../styles/ProductDetailPage.css";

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
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [stars, setStars] = useState(0);
  const [startIndex, setStartIndex] = useState(0);

  const currentReviews = reviews.slice(startIndex, startIndex + 3);

  // fetch product - redirect to home if not found
  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${productId}`)
      .then(res => res.json())
      .then(data => {
        if (data._id) {
          setProduct(data)
        } else {
          navigate('/') // redirect if product deleted
        }
        setLoading(false)
      })
      .catch(err => {
        navigate('/') // redirect on error
      })
  }, [productId])

  // fetch reviews for this specific product
  useEffect(() => {
    fetch(`http://localhost:5000/api/reviews/${productId}`)
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.log(err))
  }, [productId])

  async function handleSubmit() {
    if (name === "" || comment === "" || stars === 0) return
    try {
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: productId,
          productName: product.name,
          name: name,
          comment: comment,
          stars: stars
        })
      })
      const newReview = await response.json()
      setReviews([...reviews, newReview])
      setName("")
      setComment("")
      setStars(0)
    } catch (error) {
      alert('Something went wrong!')
    }
  }

  if (loading) return <h2 style={{ padding: "60px 90px" }}>Loading...</h2>
  if (!product) return <h2 style={{ padding: "60px 90px" }}>Product not found!</h2>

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
            onClick={() => addToCart({
              id: product._id,
              name: product.name,
              price: product.price,
              image: product.image,
              category: product.category,
            })}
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

        {reviews.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
            No reviews yet. Be the first to review!
          </p>
        ) : (
          <div className="reviews-carousel">
            <div className="reviews-grid">
              {currentReviews.map((review) => (
                <div className="review-card" key={review._id}>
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
              <button onClick={() => setStartIndex(startIndex - 1)} disabled={startIndex === 0}>‹</button>
              <button onClick={() => setStartIndex(startIndex + 1)} disabled={startIndex + 3 >= reviews.length}>›</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailPage;