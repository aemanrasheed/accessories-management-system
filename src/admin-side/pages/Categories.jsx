import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import "../styles/Categories.css";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: "", icon: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/categories",
    )
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  const filtered = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase()),
  );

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
    const { name, value } = e.target;

    // If typing in the icon field, block standard text letters and numbers
    if (name === "icon") {
      const textRegex = /[a-zA-Z0-9]/;
      if (textRegex.test(value)) {
        // Skip updating state if they try to type text
        return;
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        const response = await fetch(
          `https://accessories-management-system-production.up.railway.app/api/categories/${editingCategory._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          },
        );
        const updated = await response.json();
        setCategories(
          categories.map((cat) =>
            cat._id === editingCategory._id ? updated : cat,
          ),
        );
      } else {
        const response = await fetch(
          "https://accessories-management-system-production.up.railway.app/api/categories",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          },
        );
        const newCategory = await response.json();
        setCategories([...categories, newCategory]);
      }
      handleClose();
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await fetch(
          `https://accessories-management-system-production.up.railway.app/api/categories/${id}`,
          {
            method: "DELETE",
          },
        );
        setCategories(categories.filter((cat) => cat._id !== id));
      } catch (error) {
        alert("Something went wrong!");
      }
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

        {/* Single Stat Card */}
        <div className="categories-stat-row">
          <div className="categories-stat-card">
            <div
              className="categories-stat-icon"
              style={{ background: "#f5f0ff" }}
            >
              <BiCategory style={{ color: "#7c5cbf" }} />
            </div>
            <div>
              <h3>{categories.length}</h3>
              <p>Total Categories</p>
            </div>
          </div>
        </div>

        {/* Actions */}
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
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="4">
                    <div className="empty-state">No categories found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((cat, index) => (
                  <tr key={cat._id}>
                    <td>{index + 1}</td>
                    <td className="category-icon-cell">{cat.icon}</td>
                    <td className="category-name-cell">{cat.name}</td>
                    <td>
                      <div
                        className="action-btns"
                        style={{ justifyContent: "center" }}
                      >
                        <button
                          className="btn-edit"
                          onClick={() => handleOpenEdit(cat)}
                        >
                          <FiEdit2 /> Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(cat._id)}
                        >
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
                <button
                  type="button"
                  className="btn-modal-cancel"
                  onClick={handleClose}
                >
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
