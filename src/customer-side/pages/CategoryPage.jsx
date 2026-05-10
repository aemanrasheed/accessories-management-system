import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../components/ProductSection";

function CategoryPage({ liked, toggleLike }) { 
  const { categoryName } = useParams();

  const filteredProducts = products.filter(
    (product) => product.category === categoryName,
  );

  return (
    <div className="category-page">
      <h2 className="category-page-title">{categoryName}</h2>
      <div className="product-grid">
        {filteredProducts.map((product) => (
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

export default CategoryPage;
