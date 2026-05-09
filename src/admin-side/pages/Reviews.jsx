import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import { MdRateReview, MdStar } from "react-icons/md";
import { FiThumbsUp } from "react-icons/fi";
import "../styles/Reviews.css";

const initialReviews = [
  {
    id: 1,
    customer: "Sara K.",
    product: "Pearl Bow",
    rating: 5,
    comment: "Absolutely love my pearl bow! The quality is amazing and it looks so elegant.",
    date: "May 1, 2026",
  },
  {
    id: 2,
    customer: "Hina M.",
    product: "Beaded Bracelet",
    rating: 4,
    comment: "The beaded bracelet is so pretty and well made. Will order again!",
    date: "Apr 28, 2026",
  },
  {
    id: 3,
    customer: "Fatima R.",
    product: "Heart Locket",
    rating: 5,
    comment: "Got a custom locket and it exceeded my expectations! Perfect gift.",
    date: "Apr 25, 2026",
  },
  {
    id: 4,
    customer: "Ayesha T.",
    product: "Star Phone Charm",
    rating: 3,
    comment: "The charm is cute but took a while to arrive. Overall happy with it.",
    date: "Apr 20, 2026",
  },
  {
    id: 5,
    customer: "Zara N.",
    product: "Velvet Bow",
    rating: 5,
    comment: "The velvet bow is gorgeous! Perfect quality and fast delivery.",
    date: "Apr 15, 2026",
  },
  {
    id: 6,
    customer: "Maryam A.",
    product: "Gold Bracelet",
    rating: 4,
    comment: "Beautiful bracelet, exactly as shown in the picture. Very happy!",
    date: "Apr 10, 2026",
  },
];

const filters = ["All", "5 Stars", "4 Stars", "3 Stars", "1-2 Stars"];

const Reviews = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = reviews.filter(r => {
    const matchSearch =
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      r.product.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      activeFilter === "All" ||
      (activeFilter === "5 Stars" && r.rating === 5) ||
      (activeFilter === "4 Stars" && r.rating === 4) ||
      (activeFilter === "3 Stars" && r.rating === 3) ||
      (activeFilter === "1-2 Stars" && r.rating <= 2);

    return matchSearch && matchFilter;
  });

  const totalReviews = reviews.length;
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const fiveStarCount = reviews.filter(r => r.rating === 5).length;

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      setReviews(reviews.filter(r => r.id !== id));
    }
  };

  const getInitials = (name) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? "#f0a500" : "#ddd" }}>★</span>
    ));
  };

  return (
    <div className="reviews-layout">
      <Sidebar />

      <main className="reviews-main page-animate">

        {/* Top Bar */}
        <div className="reviews-topbar">
          <h1>Reviews</h1>
        </div>

        {/* Stat Cards */}
        <div className="reviews-stat-row">
          <div className="reviews-stat-card">
            <div className="reviews-stat-icon" style={{ background: "#fdeef0" }}>
              <MdRateReview style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{totalReviews}</h3>
              <p>Total Reviews</p>
            </div>
          </div>

          <div className="reviews-stat-card">
            <div className="reviews-stat-icon" style={{ background: "#fff4e0" }}>
              <MdStar style={{ color: "#f0a500" }} />
            </div>
            <div>
              <h3>{avgRating} ★</h3>
              <p>Average Rating</p>
            </div>
          </div>

          <div className="reviews-stat-card">
            <div className="reviews-stat-icon" style={{ background: "#eafaf1" }}>
              <FiThumbsUp style={{ color: "#27ae60" }} />
            </div>
            <div>
              <h3>{fiveStarCount}</h3>
              <p>5 Star Reviews</p>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="reviews-actions">
          <div className="reviews-filters">
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="reviews-search">
            <FiSearch style={{ color: "#aaa" }} />
            <input
              type="text"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid">
          {filtered.length === 0 ? (
            <div className="reviews-empty">No reviews found.</div>
          ) : (
            filtered.map((review) => (
              <div className="review-card" key={review.id}>

                <div className="review-card-header">
                  <div className="review-customer-info">
                    <div className="review-avatar">{getInitials(review.customer)}</div>
                    <div>
                      <div className="review-customer-name">{review.customer}</div>
                      <div className="review-date">{review.date}</div>
                    </div>
                  </div>
                  <div className="review-stars">
                    {renderStars(review.rating)}
                  </div>
                </div>

                <div className="review-product">{review.product}</div>

                <div className="review-text">"{review.comment}"</div>

                <div className="review-card-footer">
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(review.id)}
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

      </main>
    </div>
  );
};

export default Reviews;