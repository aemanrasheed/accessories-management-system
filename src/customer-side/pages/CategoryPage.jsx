import { useParams } from "react-router-dom";
// ADDED: useState and useEffect for fetching data
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function CategoryPage({ liked, toggleLike }) {
  const { categoryName } = useParams();

  // ADDED: empty array as starting state - will be filled from API
  const [products, setProducts] = useState([]);

  // const filteredProducts = products.filter(
  //   (product) => product.category === categoryName,
  // );

  // ADDED: fetches ALL products then filters by category name
  // WHY: shows only products of clicked category from database
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        // filter only products matching the category in URL
        const filtered = data.filter((p) => p.category === categoryName);
        setProducts(filtered);
      })
      .catch((err) => console.log(err));
  }, [categoryName]); // [categoryName] = re-fetch when category changes in URL

  return (
    <div className="category-page">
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
            liked={liked} // NEW
            toggleLike={toggleLike} // NEW
          />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
