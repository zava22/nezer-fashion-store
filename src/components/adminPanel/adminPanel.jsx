import { useEffect, useState } from "react";
import { BarChart3, Check, Edit3, LoaderCircle, LogOut, Package, Plus, Trash2, Users } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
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
  const { t } = useLanguage();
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

  if (authLoading) return <div className="admin-container"><p>{t("admin.loading")}</p></div>;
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
      setFeedback(t("admin.saved"));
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
    if (!window.confirm(t("admin.deleteConfirm"))) return;
    try { await deleteProduct(id); await load(); } catch (error) { setFeedback(error.message); }
  };

  const changeStatus = async (id, status) => {
    try { await updateOrderStatus(id, status); await load(); } catch (error) { setFeedback(error.message); }
  };

  const tabs = [["dashboard", t("admin.dashboard"), BarChart3], ["products", t("admin.products"), Package], ["orders", t("admin.orders"), Check], ["users", t("admin.users"), Users]];
  return (
    <div className="admin-container">
      <header className="admin-header"><div><span className="label">{t("admin.controlRoom")}</span><h1 className="admin-title">{t("admin.title")}</h1></div><button type="button" className="admin-logout" onClick={logout}><LogOut size={15} /> {t("admin.logOut")}</button></header>
      <nav className="admin-tabs">{tabs.map(([id, label, Icon]) => <button key={id} className={`tab-button ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)}><Icon size={15} /> {label}{id === "orders" && orders.length ? ` (${orders.length})` : ""}</button>)}</nav>
      {feedback && <p className="admin-feedback">{feedback}</p>}
      {loading ? <div className="admin-loading"><LoaderCircle className="auth-spinner" /> {t("admin.loading")}</div> : (
        <>
          {activeTab === "dashboard" && <section className="admin-section admin-stats">{[[t("admin.users"), stats.users, Users], [t("admin.products"), stats.products, Package], [t("admin.orders"), stats.orders, Check], [t("admin.pending"), stats.pending, BarChart3], [t("admin.revenue"), `$${Number(stats.revenue || 0).toFixed(2)}`, BarChart3]].map(([label, value, Icon]) => <article className="admin-stat" key={label}><Icon size={18} /><span>{label}</span><strong>{value ?? 0}</strong></article>)}</section>}
           {activeTab === "products" && <section className="admin-section"><div className="admin-section-heading"><h2>{editingId ? t("admin.editProduct") : t("admin.addProduct")}</h2>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>{t("admin.cancelEdit")}</button>}</div><form className="admin-form" onSubmit={save}>{[["name", t("common.name")], ["price", t("admin.price")], ["oldPrice", t("admin.oldPrice")], ["image", t("admin.primaryImage")], ["images", t("admin.additionalImages")], ["category", t("common.category")], ["subcategory", t("admin.subcategory")], ["sizes", t("admin.sizes")], ["colors", t("admin.colors")], ["stock", t("admin.stock")]].map(([name, label]) => <label key={name}>{label}<input name={name} type={["price", "oldPrice", "stock"].includes(name) ? "number" : "text"} value={form[name] ?? ""} onChange={(event) => setForm({ ...form, [name]: event.target.value })} required={["name", "price"].includes(name)} /></label>)}<label>{t("admin.description")}<textarea name="description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><div className="admin-checks">{[["isNewArrival", t("admin.newArrival")], ["isBestSeller", t("admin.bestSeller")], ["featured", t("admin.featured")]].map(([name, label]) => <label key={name}><input type="checkbox" checked={Boolean(form[name])} onChange={(event) => setForm({ ...form, [name]: event.target.checked })} /> {label}</label>)}</div><button type="submit" className="submit-btn" disabled={saving}>{saving ? t("common.loading") : editingId ? t("admin.updateProduct") : t("admin.saveProduct")} <Plus size={15} /></button></form><div className="admin-product-list">{products.map((product) => <article className="admin-product-row" key={product._id}><img src={product.image || product.images?.[0]} alt="" /><div><strong>{product.name}</strong><span>${product.price} · {product.stock} {t("admin.inStock")}</span><small>{product.isNewArrival ? `${t("admin.newArrival")} ` : ""}{product.isBestSeller ? t("admin.bestSeller") : ""}</small></div><button type="button" onClick={() => edit(product)} aria-label={`${t("admin.editProduct")} ${product.name}`}><Edit3 size={15} /></button><button type="button" onClick={() => remove(product._id)} aria-label={`${t("actions.clear")} ${product.name}`}><Trash2 size={15} /></button></article>)}</div></section>}
           {activeTab === "orders" && <section className="admin-section"><h2>{t("admin.orders")}</h2>{!orders.length ? <p className="admin-empty">{t("admin.noOrders")}</p> : <div className="admin-table-wrap"><table className="users-table"><thead><tr><th>{t("admin.order")}</th><th>{t("admin.customer")}</th><th>{t("common.total")}</th><th>{t("admin.status")}</th><th>{t("admin.date")}</th></tr></thead><tbody>{orders.map((order) => { const totalPrice = Number(order.totalPrice ?? order.total ?? 0); return <tr key={order._id}><td>#{order.orderNumber || order._id}</td><td>{order.customerName}<small>{order.phone}<br />{order.telegramUsername}</small></td><td>${totalPrice.toFixed(2)}</td><td><select value={order.status || "pending"} onChange={(event) => changeStatus(order._id, event.target.value)}>{statuses.map((status) => <option key={status} value={status}>{t(`admin.statuses.${status}`)}</option>)}</select></td><td>{new Date(order.createdAt).toLocaleDateString()}</td></tr>; })}</tbody></table></div>}</section>}
           {activeTab === "users" && <section className="admin-section"><h2>{t("admin.registeredUsers")}</h2>{!users.length ? <p className="admin-empty">{t("admin.noUsers")}</p> : <div className="admin-table-wrap"><table className="users-table"><thead><tr><th>{t("common.name")}</th><th>{t("admin.customer")}</th><th>{t("admin.verified")}</th><th>{t("admin.joined")}</th></tr></thead><tbody>{users.map((item) => <tr key={item._id}><td>{item.name}</td><td>{item.email}<small>{item.phone}<br />{item.telegramUsername}</small></td><td>{item.isEmailVerified ? t("common.yes") : t("common.no")}</td><td>{new Date(item.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>}
        </>
      )}
    </div>
  );
}