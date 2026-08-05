import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function CategoriesSection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true); // ADDED
  const sectionRef = useRef(null); // ADDED

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/categories",
    )
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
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

  return (
    // ADDED: fly-in class and ref
    <div className="categories-section fly-in" ref={sectionRef}>
      <h2>Categories</h2>
      <div className="categories-grid">
        {/* ADDED: skeleton cards when loading */}
        {loading
          ? Array(8)
              .fill(0)
              .map((_, i) => (
                <div className="category-card-skeleton" key={i}>
                  <div className="skeleton skeleton-icon" />
                  <div className="skeleton skeleton-line medium" />
                </div>
              ))
          : categories.map((cat) => (
              <Link
                to={`/category/${cat.name}`}
                key={cat._id}
                className="category-card"
                style={{ textDecoration: "none" }}
              >
                <span className="category-icon">{cat.icon}</span>
                <p>{cat.name}</p>
              </Link>
            ))}
      </div>
    </div>
  );
}
export default CategoriesSection;
