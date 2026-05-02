import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const allProducts = [
  {
    id: 1,
    name: "Pearl Bow",
    price: 350,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 2,
    name: "Silk Bow",
    price: 400,
    category: "Bows",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d",
  },
  {
    id: 3,
    name: "Beaded Bracelet",
    price: 500,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401",
  },
  {
    id: 4,
    name: "Chain Bracelet",
    price: 600,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401",
  },
  {
    id: 5,
    name: "Heart Locket",
    price: 800,
    category: "Lockets",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e",
  },
  {
    id: 6,
    name: "Star Phone Charm",
    price: 300,
    category: "Phone Charms",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e",
  },
];

function CategoryPage() {
  const { categoryName } = useParams();

  const filteredProducts = allProducts.filter(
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
          />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
