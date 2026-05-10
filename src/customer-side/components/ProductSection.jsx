import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

export const products = [
  // BOWS
  {
    id: 1,
    name: "Pearl Bow",
    price: 350,
    category: "Bows",
    description:
      "A beautiful handcrafted pearl bow, perfect for adding elegance to any outfit. Made with high quality satin ribbon and pearl detailing.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 2,
    name: "Silk Bow",
    price: 400,
    category: "Bows",
    description:
      "A beautiful handcrafted pearl bow, perfect for adding elegance to any outfit. Made with high quality satin ribbon and pearl detailing.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 3,
    name: "Yellow Bow",
    price: 300,
    category: "Bows",
    description:
      "A beautiful handcrafted pearl bow, perfect for adding elegance to any outfit. Made with high quality satin ribbon and pearl detailing.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 4,
    name: "Velvet Bow",
    price: 450,
    category: "Bows",
    description:
      "A beautiful handcrafted pearl bow, perfect for adding elegance to any outfit. Made with high quality satin ribbon and pearl detailing.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 5,
    name: "Satin Bow",
    price: 380,
    category: "Bows",
    description:
      "A beautiful handcrafted pearl bow, perfect for adding elegance to any outfit. Made with high quality satin ribbon and pearl detailing.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 6,
    name: "Lace Bow",
    price: 420,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 7,
    name: "Ribbon Bow",
    price: 280,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 8,
    name: "Mini Bow",
    price: 250,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 9,
    name: "Floral Bow",
    price: 500,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 10,
    name: "Classic Bow",
    price: 320,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },

  {
    id: 11,
    name: "Beaded Bracelet",
    price: 500,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 12,
    name: "Chain Bracelet",
    price: 600,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 13,
    name: "Pearl Bracelet",
    price: 700,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 14,
    name: "Gold Bracelet",
    price: 800,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 15,
    name: "Silver Bracelet",
    price: 750,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 16,
    name: "Charm Bracelet",
    price: 650,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 17,
    name: "Flower Bracelet",
    price: 450,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 18,
    name: "Crystal Bracelet",
    price: 550,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 19,
    name: "Dainty Bracelet",
    price: 480,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },
  {
    id: 20,
    name: "Layered Bracelet",
    price: 620,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
  },

  // LOCKETS
  {
    id: 21,
    name: "Heart Locket",
    price: 800,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 22,
    name: "Star Locket",
    price: 750,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 23,
    name: "Moon Locket",
    price: 900,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 24,
    name: "Oval Locket",
    price: 850,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 25,
    name: "Round Locket",
    price: 700,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 26,
    name: "Flower Locket",
    price: 820,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 27,
    name: "Vintage Locket",
    price: 950,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 28,
    name: "Pearl Locket",
    price: 880,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 29,
    name: "Gold Locket",
    price: 1000,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 30,
    name: "Silver Locket",
    price: 780,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },

  // PHONE CHARMS
  {
    id: 31,
    name: "Star Phone Charm",
    price: 300,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 32,
    name: "Heart Phone Charm",
    price: 280,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 33,
    name: "Bow Phone Charm",
    price: 320,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 34,
    name: "Moon Phone Charm",
    price: 350,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 35,
    name: "Flower Phone Charm",
    price: 300,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 36,
    name: "Pearl Phone Charm",
    price: 380,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 37,
    name: "Crystal Phone Charm",
    price: 420,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 38,
    name: "Butterfly Phone Charm",
    price: 350,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 39,
    name: "Daisy Phone Charm",
    price: 290,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
  {
    id: 40,
    name: "Ribbon Phone Charm",
    price: 310,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
];

function ProductSection({ liked, toggleLike }) {
  return (
    <div className="product-section">
      <div className="section-header">
        <h2>Our Products</h2>
        <Link to="/all-products" className="view-all">
          View All →
        </Link>
      </div>

      <div className="product-grid">
        {products.slice(0, 10).map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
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

export default ProductSection;
