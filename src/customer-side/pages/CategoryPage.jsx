import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react"; // ADDED useRef
import ProductCard from "../components/ProductCard";

function CategoryPage({ liked, toggleLike }) {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const pageRef = useRef(null); // ADDED

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/products",
    )
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((p) => p.category === categoryName);
        setProducts(filtered);
      })
      .catch((err) => console.log(err));
  }, [categoryName]);

  // ADDED: fly-in on load
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          pageRef.current.classList.add("fly-in-visible");
        }
      },
      { threshold: 0.05 },
    );
    if (pageRef.current) observer.observe(pageRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    // ADDED: fly-in class and ref
    <div className="category-page fly-in" ref={pageRef}>
      <h2 className="category-page-title">{categoryName}</h2>
      <div className="product-grid">
        {products.map((product) => (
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

export default CategoryPage;
