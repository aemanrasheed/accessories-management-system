import { Link } from 'react-router-dom'

const categories = [
  { id: 1, name: "Bows", icon: "🎀" },
  { id: 2, name: "Bracelets", icon: "📿" },
  { id: 3, name: "Lockets", icon: "💛" },
  { id: 4, name: "Phone Charms", icon: "📱" },
]

function CategoriesSection() {
  return (
    <div className="categories-section">
      <h2>Shop by Category</h2>
      <div className="categories-grid">
        {categories.map((cat) => (
          <Link
            to={`/category/${cat.name}`}
            key={cat.id}
            className="category-card"
            style={{ textDecoration: 'none' }}
          >
            <span className="category-icon">{cat.icon}</span>
            <p>{cat.name}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default CategoriesSection