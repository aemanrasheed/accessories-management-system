import { useEffect, useRef } from "react";  // ADDED useEffect, useRef
import ProductCard from "../components/ProductCard";

function WishlistPage({ liked, toggleLike }) {
  const pageRef = useRef(null);  // ADDED

  // ADDED: fly-in on load
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          pageRef.current.classList.add("fly-in-visible");
        }
      },
      { threshold: 0.05 }
    );
    if (pageRef.current) observer.observe(pageRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    // ADDED: fly-in class and ref
    <div className="category-page fly-in" ref={pageRef}>
      <h2 className="category-page-title">My Wishlist 🤍</h2>
      {liked.length === 0 ? (
        <p className="empty-wishlist">You haven't liked any products yet!</p>
      ) : (
        <div className="product-grid">
          {liked.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category}
              liked={liked}
              toggleLike={toggleLike}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default WishlistPage;