// ADDED useState and useEffect - useState stores products array, useEffect fetches when page loads
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

function ProductSection({ liked, toggleLike }) {
  // ADDED: empty array - will be filled from API when page loads

  const [products, setProducts] = useState([]);

  // ADDED: fetches products from backend when page loads
  // WHY: customer side now always shows latest products from database
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []); // empty [] = run only once when page loads

  return (
    <div className="product-section" id="products-section">
      <div className="section-header">
        <h2>Our Products</h2>
        <Link to="/all-products" className="view-all">
          View All →
        </Link>
      </div>

      <div className="product-grid">
        {products.slice(0, 10).map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            name={product.name}
            price={product.price}
            image={product.image}
            category={product.category}
            liked={liked} // NEW
            toggleLike={toggleLike} // NEW
          />
        ))}
      </div>
    </div>
  );
}
export default ProductSection;
