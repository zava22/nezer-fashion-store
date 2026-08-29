import React, { useState, useEffect } from "react";
import { fetchProducts, addProduct, deleteProduct, fetchUsers } from "../../api";
import "./adminPanel.css";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("monitoring");
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  // Form states for adding product
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("General");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadProducts();
    loadUsers();
  }, []);

  const loadProducts = async () => {
    const data = await fetchProducts();
    if (Array.isArray(data)) setProducts(data);
  };

  const loadUsers = async () => {
    const data = await fetchUsers();
    if (Array.isArray(data)) setUsers(data);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!name || !price || !image) {
      alert("Please fill in Name, Price, and Image URL");
      return;
    }

    const newProduct = { name, price: Number(price), image, category, description };
    const res = await addProduct(newProduct);

    if (res.success) {
      alert("Product added successfully!");
      setName("");
      setPrice("");
      setImage("");
      setDescription("");
      loadProducts();
    } else {
      alert(res.message || "Failed to add product");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">🛠️ Admin Panel</h1>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === "monitoring" ? "active" : ""}`}
          onClick={() => setActiveTab("monitoring")}
        >
          📊 Monitoring
        </button>
        <button
          className={`tab-button ${activeTab === "addProduct" ? "active" : ""}`}
          onClick={() => setActiveTab("addProduct")}
        >
          ➕ Add Product
        </button>
        <button
          className={`tab-button ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          👥 Users ({users.length})
        </button>
      </div>

      {/* 📊 Monitoring Tab */}
      {activeTab === "monitoring" && (
        <div className="admin-section">
          <h2>Product Inventory ({products.length})</h2>
          <div className="product-grid">
            {products.map((p) => (
              <div key={p._id} className="product-card">
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p className="price">${p.price}</p>
                <button className="delete-btn" onClick={() => handleDeleteProduct(p._id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ➕ Add Product Tab */}
      {activeTab === "addProduct" && (
        <div className="admin-section">
          <h2>Add New Product</h2>
          <form className="admin-form" onSubmit={handleAddProduct}>
            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Price ($)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit" className="submit-btn">
              Save Product
            </button>
          </form>
        </div>
      )}

      {/* 👥 Users Tab */}
      {activeTab === "users" && (
        <div className="admin-section">
          <h2>Registered Users</h2>
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}