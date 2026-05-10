import ProductCard from "../components/ProductCard";
import { products } from "../components/ProductSection";

function AllProductsPage({ liked, toggleLike }) {
  return (
    <div className="category-page">
      <h2 className="category-page-title">All Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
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
