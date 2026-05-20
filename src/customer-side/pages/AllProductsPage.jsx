// ADDED: useState and useEffect for fetching data
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function AllProductsPage({ liked, toggleLike }) {
  // ADDED: empty array as starting state - will be filled from API
  const [products, setProducts] = useState([]);

  // ADDED: fetches all products when page loads
  // WHY: View All page shows all products from database
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []); // empty [] = run only once when page loads

  return (
    <div className="category-page">
      <h2 className="category-page-title">All Products</h2>
      <div className="product-grid">
        {products.map((product) => (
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

export default AllProductsPage;
