import { useNavigate } from "react-router-dom";
import "../styles/ProductSection.css";  // ADDED

function ProductCard({ id, name, price, image, category, stock, liked, toggleLike }) {
  const navigate = useNavigate();
  const isLiked = liked && liked.find((p) => p.id === id);
  const isOutOfStock = Number(stock) === 0;

  return (
    <div className="product-card" onClick={() => navigate(`/product/${id}`)}>
      <div className="product-card-image-wrapper">
        <img src={image} alt={name} />
        {isOutOfStock && (
          <span className="out-of-stock-badge">Out of Stock</span>
        )}
        <span
          className="heart-icon"
          onClick={(e) => {
            e.stopPropagation();
            toggleLike({ id, name, price, image, category });
          }}
        >
          {isLiked ? "❤️" : "🤍"}
        </span>
      </div>
      <div className="product-info">
        <p className="product-category">{category}</p>
        <h3>{name}</h3>
        <p>Rs. {price}</p>
        <button
          disabled={isOutOfStock}
          className={isOutOfStock ? "btn-out-of-stock" : ""}
          onClick={(e) => {
            e.stopPropagation();
            if (!isOutOfStock) navigate(`/product/${id}`);
          }}
        >
          {isOutOfStock ? "Out of Stock" : "View Details"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;