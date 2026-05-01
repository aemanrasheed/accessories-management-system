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
          <div className="category-card" key={cat.id}>
            <span className="category-icon">{cat.icon}</span>
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default CategoriesSection