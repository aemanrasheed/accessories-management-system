import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import { FiShoppingBag } from "react-icons/fi";
import "../styles/Categories.css";

const initialCategories = [
  { id: 1, name: "Bows", icon: "🎀", productCount: 12 },
  { id: 2, name: "Bracelets", icon: "💫", productCount: 8 },
  { id: 3, name: "Lockets", icon: "🔮", productCount: 5 },
  { id: 4, name: "Phone Charms", icon: "📱", productCount: 9 },
];

const Categories = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: "", icon: "" });
  const [search, setSearch] = useState("");

  const filtered = categories.filter(cat =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  const mostPopular = categories.length > 0
    ? categories.reduce((a, b) => a.productCount > b.productCount ? a : b).name
    : "N/A";

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setFormData({ name: "", icon: "" });
    setShowModal(true);
  };

  const handleOpenEdit = (category) => {
    setEditingCategory(category);
    setFormData({ name: category.name, icon: category.icon });
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingCategory(null);
    setFormData({ name: "", icon: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingCategory) {
      setCategories(categories.map(cat =>
        cat.id === editingCategory.id
          ? { ...cat, name: formData.name, icon: formData.icon }
          : cat
      ));
    } else {
      const newCategory = {
        id: categories.length + 1,
        name: formData.name,
        icon: formData.icon,
        productCount: 0,
      };
      setCategories([...categories, newCategory]);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  return (
    <div className="categories-layout">
      <Sidebar />

      <main className="categories-main page-animate">

        {/* Top Bar */}
        <div className="categories-topbar">
          <h1>Categories</h1>
        </div>

        {/* Stat Cards */}
        <div className="categories-stat-row">
          <div className="categories-stat-card">
            <div className="categories-stat-icon" style={{ background: "#f5f0ff" }}>
              <BiCategory style={{ color: "#7c5cbf" }} />
            </div>
            <div>
              <h3>{categories.length}</h3>
              <p>Total Categories</p>
            </div>
          </div>

          <div className="categories-stat-card">
            <div className="categories-stat-icon" style={{ background: "#fdeef0" }}>
              <FiShoppingBag style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{categories.reduce((sum, cat) => sum + cat.productCount, 0)}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className="categories-stat-card">
            <div className="categories-stat-icon" style={{ background: "#eafaf1" }}>
              <FiShoppingBag style={{ color: "#27ae60" }} />
            </div>
            <div>
              <h3>{mostPopular}</h3>
              <p>Most Products</p>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="categories-actions">
          <div className="products-search">
            <FiSearch style={{ color: "#aaa" }} />
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-add" onClick={handleOpenAdd}>
            <FiPlus /> Add Category
          </button>
        </div>

        {/* Table */}
        <div className="categories-card">
          <table className="categories-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Icon</th>
                <th>Category Name</th>
                <th>Products</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    <div className="empty-state">No categories found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((cat, index) => (
                  <tr key={cat.id}>
                    <td>{index + 1}</td>
                    <td className="category-icon-cell">{cat.icon}</td>
                    <td className="category-name-cell">{cat.name}</td>
                    <td>
                      <span className="category-count">{cat.productCount} Products</span>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-edit" onClick={() => handleOpenEdit(cat)}>
                          <FiEdit2 /> Edit
                        </button>
                        <button className="btn-delete" onClick={() => handleDelete(cat.id)}>
                          <FiTrash2 /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCategory ? "Edit Category" : "Add Category"}</h2>
            <form className="modal-form" onSubmit={handleSave}>

              <div>
                <label>Category Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Bows"
                  required
                />
              </div>

              <div>
                <label>Icon (Emoji) *</label>
                <input
                  type="text"
                  name="icon"
                  value={formData.icon}
                  onChange={handleChange}
                  placeholder="e.g. 🎀"
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-modal-cancel" onClick={handleClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-modal-save">
                  {editingCategory ? "Update" : "Save"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Categories;