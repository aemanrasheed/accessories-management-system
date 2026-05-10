import { useNavigate } from "react-router-dom";

function ProductCard({ id, name, price, image, category, liked, toggleLike }) {
  // NEW - added liked and toggleLike
  const navigate = useNavigate();
  const isLiked = liked && liked.find((p) => p.id === id); // NEW

  return (
    <div className="product-card" onClick={() => navigate(`/product/${id}`)}>
      <div className="product-card-image-wrapper">
        {" "}
        {/* NEW - wrapper div */}
        <img src={image} alt={name} />
        <span // NEW - heart icon
          className="heart-icon"
          onClick={(e) => {
            e.stopPropagation();
            toggleLike({ id, name, price, image, category });
          }}
        >
          {isLiked ? "❤️" : "🤍"} {/* NEW - filled or hollow heart */}
        </span>
      </div>{" "}
      {/* NEW - end wrapper */}
      <div className="product-info">
        <p className="product-category">{category}</p>
        <h3>{name}</h3>
        <p>Rs. {price}</p>
        <button onClick={(e) => e.stopPropagation()}>View Details</button>
      </div>
    </div>
  );
}

export default ProductCard;
