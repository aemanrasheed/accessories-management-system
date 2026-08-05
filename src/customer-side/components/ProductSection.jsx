import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

function ProductSection({ liked, toggleLike }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // ADDED
  const sectionRef = useRef(null); // ADDED

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/products",
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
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
    <div
      className="product-section fly-in"
      ref={sectionRef}
      id="products-section"
    >
      <div className="section-header">
        <h2>Our Products</h2>
        <Link to="/all-products" className="view-all">
          View All →
        </Link>
      </div>

      <div className="product-grid">
        {/* ADDED: skeleton cards when loading */}
        {loading
          ? Array(8)
              .fill(0)
              .map((_, i) => (
                <div className="product-card-skeleton" key={i}>
                  <div className="skeleton skeleton-img" />
                  <div className="skeleton-info">
                    <div className="skeleton skeleton-line short" />
                    <div className="skeleton skeleton-line" />
                    <div className="skeleton skeleton-line medium" />
                    <div className="skeleton skeleton-btn" />
                  </div>
                </div>
              ))
          : products
              .slice(0, 10)
              .map((product) => (
                <ProductCard
                  key={product._id}
                  id={product._id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  liked={liked}
                  toggleLike={toggleLike}
                />
              ))}
      </div>
    </div>
  );
}
export default ProductSection;
