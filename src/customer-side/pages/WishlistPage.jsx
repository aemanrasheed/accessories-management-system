import ProductCard from "../components/ProductCard";

function WishlistPage({ liked, toggleLike }) {
  return (
    <div className="category-page">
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
  )
}

export default WishlistPage