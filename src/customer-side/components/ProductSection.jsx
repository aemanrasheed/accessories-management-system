import ProductCard from "../../customer-side/components/ProductCard";

const products = [
  {
    id: 1,
    name: "Pearl Bow",
    price: 350,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 2,
    name: "Beaded Bracelet",
    price: 500,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401",
  },
  {
    id: 3,
    name: "Heart Locket",
    price: 800,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 4,
    name: "Star Phone Charm",
    price: 300,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
];

function ProductSection() {
  return (
    <div className="product-section">
      <div className="section-header">
        <h2>Our Products</h2>
        <a href="#" className="view-all">
          View All →
        </a>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            category={product.category}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductSection;
