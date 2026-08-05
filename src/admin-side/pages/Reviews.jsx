import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import { MdRateReview, MdStar } from "react-icons/md";
import { FiThumbsUp } from "react-icons/fi";
import "../styles/Reviews.css";

const filters = ["All", "5 Stars", "4 Stars", "3 Stars", "1-2 Stars"];

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/reviews",
    )
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.log(err));
  }, []);

  const filtered = reviews.filter((r) => {
    const matchSearch =
      r.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.productName?.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      activeFilter === "All" ||
      (activeFilter === "5 Stars" && r.stars === 5) ||
      (activeFilter === "4 Stars" && r.stars === 4) ||
      (activeFilter === "3 Stars" && r.stars === 3) ||
      (activeFilter === "1-2 Stars" && r.stars <= 2);

    return matchSearch && matchFilter;
  });

  const totalReviews = reviews.length;
  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
    : "0.0";
  const fiveStarCount = reviews.filter((r) => r.stars === 5).length;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        await fetch(
          `https://accessories-management-system-production.up.railway.app/api/reviews/${id}`,
          {
            method: "DELETE",
          },
        );
        setReviews(reviews.filter((r) => r._id !== id));
      } catch (err) {
        alert("Failed to delete review.");
      }
    }
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? "#f0a500" : "#ddd" }}>
        ★
      </span>
    ));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="reviews-layout">
      <Sidebar />

      <main className="reviews-main page-animate">
        <div className="reviews-topbar">
          <h1>Reviews</h1>
        </div>

        {/* Stat Cards */}
        <div className="reviews-stat-row">
          <div className="reviews-stat-card">
            <div
              className="reviews-stat-icon"
              style={{ background: "#fdeef0" }}
            >
              <MdRateReview style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{totalReviews}</h3>
              <p>Total Reviews</p>
            </div>
          </div>

          <div className="reviews-stat-card">
            <div
              className="reviews-stat-icon"
              style={{ background: "#fff4e0" }}
            >
              <MdStar style={{ color: "#f0a500" }} />
            </div>
            <div>
              <h3>{avgRating} ★</h3>
              <p>Average Rating</p>
            </div>
          </div>

          <div className="reviews-stat-card">
            <div
              className="reviews-stat-icon"
              style={{ background: "#eafaf1" }}
            >
              <FiThumbsUp style={{ color: "#27ae60" }} />
            </div>
            <div>
              <h3>{fiveStarCount}</h3>
              <p>5 Star Reviews</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="reviews-actions">
          <div className="reviews-filters">
            {filters.map((f) => (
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
              <div className="review-card" key={review._id}>
                {/* Header - name, date, stars, delete bin */}
                <div className="review-card-header">
                  <div className="review-customer-info">
                    <div className="review-avatar">
                      {getInitials(review.name)}
                    </div>
                    <div>
                      <div className="review-customer-name">{review.name}</div>
                      <div className="review-date">
                        {formatDate(review.createdAt)}
                      </div>
                    </div>
                  </div>

                  {/* Stars + Delete bin side by side */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div className="review-stars">
                      {renderStars(review.stars)}
                    </div>
                    <button
                      onClick={() => handleDelete(review._id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#e74c3c",
                        fontSize: "16px",
                        display: "flex",
                        alignItems: "center",
                        padding: "4px",
                        borderRadius: "6px",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#fdeef0")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "none")
                      }
                      title="Delete review"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>

                {/* Product info + comment */}
                <div style={{ margin: "4px 0 8px 0" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        background: "#f5f0ff",
                        color: "#7c5cbf",
                        fontSize: "11px",
                        fontWeight: "600",
                        padding: "4px 12px",
                        borderRadius: "20px",
                      }}
                    >
                      {review.productCategory}
                    </span>
                    <p
                      style={{
                        fontSize: "15px",
                        fontWeight: "700",
                        color: "#333",
                        margin: 0,
                      }}
                    >
                      {review.productName}
                    </p>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#666",
                      lineHeight: "1.6",
                      fontStyle: "italic",
                      margin: 0,
                    }}
                  >
                    "{review.comment}"
                  </p>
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
