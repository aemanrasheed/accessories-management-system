import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function CategoriesSection() {
  // ADDED: fetch categories from backend
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="categories-section">
      <h2>Categories</h2>
      <div className="categories-grid">
        {categories.map((cat) => (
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
