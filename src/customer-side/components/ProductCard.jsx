function ProductCard({ name, price, image, category }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <div className="product-info">
        {/* <span className="product-category">{category}</span> */}
        <p className="product-category">{category}</p>
        <h3>{name}</h3>
        <p>Rs. {price}</p>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
