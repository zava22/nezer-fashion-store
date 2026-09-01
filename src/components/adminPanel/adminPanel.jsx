import { useEffect, useState } from "react";
import { BarChart3, Check, Edit3, LoaderCircle, LogOut, Package, Plus, Trash2, Users } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  addProduct,
  deleteProduct,
  fetchAdminStats,
  fetchOrders,
  fetchProducts,
  fetchUsers,
  updateOrderStatus,
  updateProduct,
} from "../../services/api";
import "./adminPanel.css";

const emptyForm = { name: "", price: "", oldPrice: "", image: "", images: "", category: "Women", subcategory: "", description: "", sizes: "XS,S,M,L,XL", colors: "", stock: 0, isNewArrival: false, isBestSeller: false, featured: false };
const statuses = ["pending", "confirmed", "processing", "shipped", "completed", "cancelled"];

export default function AdminPanel() {
  const { user, isLoading: authLoading, isAdmin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const [productList, orderResult, userResult, statResult] = await Promise.all([fetchProducts(), fetchOrders(), fetchUsers(), fetchAdminStats()]);
      setProducts(productList || []);
      setOrders(orderResult.orders || []);
      setUsers(userResult.users || []);
      setStats(statResult.stats || {});
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { if (isAdmin) load(); }, [isAdmin]);

  if (authLoading) return <div className="admin-container"><p>Loading admin workspace...</p></div>;
  if (!user || !isAdmin) return <Navigate to="/account" replace />;

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
        stock: Number(form.stock),
        images: `${form.image},${form.images}`.split(",").map((item) => item.trim()).filter(Boolean),
        sizes: form.sizes.split(",").map((item) => item.trim()).filter(Boolean),
        colors: form.colors.split(",").map((item) => item.trim()).filter(Boolean),
      };
      if (editingId) await updateProduct(editingId, payload); else await addProduct(payload);
      setForm(emptyForm);
      setEditingId(null);
      setFeedback("Product saved.");
      await load();
    } catch (error) {
      setFeedback(error.message);
    } finally { setSaving(false); }
  };

  const edit = (product) => {
    setEditingId(product._id);
    setForm({ ...emptyForm, ...product, image: product.image || product.images?.[0] || "", images: (product.images || []).slice(1).join(","), sizes: (product.sizes || []).join(","), colors: (product.colors || []).join(","), isNewArrival: product.isNewArrival, isBestSeller: product.isBestSeller });
    setActiveTab("products");
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product permanently?")) return;
    try { await deleteProduct(id); await load(); } catch (error) { setFeedback(error.message); }
  };

  const changeStatus = async (id, status) => {
    try { await updateOrderStatus(id, status); await load(); } catch (error) { setFeedback(error.message); }
  };

  const tabs = [["dashboard", "Dashboard", BarChart3], ["products", "Products", Package], ["orders", "Orders", Check], ["users", "Users", Users]];
  return (
    <div className="admin-container">
      <header className="admin-header"><div><span className="label">NEZÉR / Control room</span><h1 className="admin-title">Admin workspace.</h1></div><button type="button" className="admin-logout" onClick={logout}><LogOut size={15} /> Log out</button></header>
      <nav className="admin-tabs">{tabs.map(([id, label, Icon]) => <button key={id} className={`tab-button ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)}><Icon size={15} /> {label}{id === "orders" && orders.length ? ` (${orders.length})` : ""}</button>)}</nav>
      {feedback && <p className="admin-feedback">{feedback}</p>}
      {loading ? <div className="admin-loading"><LoaderCircle className="auth-spinner" /> Loading workspace...</div> : (
        <>
          {activeTab === "dashboard" && <section className="admin-section admin-stats">{[["Users", stats.users, Users], ["Products", stats.products, Package], ["Orders", stats.orders, Check], ["Pending", stats.pending, BarChart3], ["Revenue", `$${Number(stats.revenue || 0).toFixed(2)}`, BarChart3]].map(([label, value, Icon]) => <article className="admin-stat" key={label}><Icon size={18} /><span>{label}</span><strong>{value ?? 0}</strong></article>)}</section>}
          {activeTab === "products" && <section className="admin-section"><div className="admin-section-heading"><h2>{editingId ? "Edit product" : "Add product"}</h2>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel edit</button>}</div><form className="admin-form" onSubmit={save}>{[["name", "Name"], ["price", "Price"], ["oldPrice", "Old price"], ["image", "Primary image URL"], ["images", "Additional image URLs (comma separated)"], ["category", "Category"], ["subcategory", "Subcategory"], ["sizes", "Sizes (comma separated)"], ["colors", "Colors (comma separated)"], ["stock", "Stock"]].map(([name, label]) => <label key={name}>{label}<input name={name} type={["price", "oldPrice", "stock"].includes(name) ? "number" : "text"} value={form[name] ?? ""} onChange={(event) => setForm({ ...form, [name]: event.target.value })} required={["name", "price"].includes(name)} /></label>)}<label>Description<textarea name="description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><div className="admin-checks">{[["isNewArrival", "New arrival"], ["isBestSeller", "Best seller"], ["featured", "Featured"]].map(([name, label]) => <label key={name}><input type="checkbox" checked={Boolean(form[name])} onChange={(event) => setForm({ ...form, [name]: event.target.checked })} /> {label}</label>)}</div><button type="submit" className="submit-btn" disabled={saving}>{saving ? "Saving..." : editingId ? "Update product" : "Save product"} <Plus size={15} /></button></form><div className="admin-product-list">{products.map((product) => <article className="admin-product-row" key={product._id}><img src={product.image || product.images?.[0]} alt="" /><div><strong>{product.name}</strong><span>${product.price} · {product.stock} in stock</span><small>{product.isNewArrival ? "NEW " : ""}{product.isBestSeller ? "BEST SELLER" : ""}</small></div><button type="button" onClick={() => edit(product)} aria-label={`Edit ${product.name}`}><Edit3 size={15} /></button><button type="button" onClick={() => remove(product._id)} aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button></article>)}</div></section>}
           {activeTab === "orders" && <section className="admin-section"><h2>Orders</h2>{!orders.length ? <p className="admin-empty">No orders yet.</p> : <div className="admin-table-wrap"><table className="users-table"><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>{orders.map((order) => { const totalPrice = Number(order.totalPrice ?? order.total ?? 0); return <tr key={order._id}><td>#{order.orderNumber || order._id}</td><td>{order.customerName}<small>{order.phone}<br />{order.telegramUsername}</small></td><td>${totalPrice.toFixed(2)}</td><td><select value={order.status || "pending"} onChange={(event) => changeStatus(order._id, event.target.value)}>{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></td><td>{new Date(order.createdAt).toLocaleDateString()}</td></tr>; })}</tbody></table></div>}</section>}
          {activeTab === "users" && <section className="admin-section"><h2>Registered users</h2>{!users.length ? <p className="admin-empty">No registered users yet.</p> : <div className="admin-table-wrap"><table className="users-table"><thead><tr><th>Name</th><th>Contact</th><th>Verified</th><th>Joined</th></tr></thead><tbody>{users.map((item) => <tr key={item._id}><td>{item.name}</td><td>{item.email}<small>{item.phone}<br />{item.telegramUsername}</small></td><td>{item.isEmailVerified ? "Yes" : "No"}</td><td>{new Date(item.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>}
        </>
      )}
    </div>
  );
}