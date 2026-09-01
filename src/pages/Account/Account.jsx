import { useEffect, useState } from "react";
import { ArrowRight, Check, LoaderCircle, LogOut, Save, ShoppingBag } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { useAuth } from "../../context/AuthContext";
import { fetchOrders } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";
import "./Account.css";

function Account() {
  const { user, isLoading, logout, update } = useAuth();
  const { t } = useLanguage();
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) return;
    setForm({ name: user.name, phone: user.phone, telegramUsername: user.telegramUsername });
    fetchOrders().then((result) => setOrders(result.orders || [])).catch(() => {});
  }, [user]);

  if (isLoading) return <div className="account-page"><Header /><main className="account-dashboard"><div className="container"><p>Loading account...</p></div></main></div>;
  if (!user) return <Navigate to="/auth" replace />;

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      await update(form);
      setMessage("Profile saved.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="account-page">
      <Header />
      <main className="account-dashboard">
        <div className="container-wide">
          <div className="account-dashboard__heading">
            <div><span className="label">NEZÉR / Account</span><h1 className="display-md">Hello, {user.name.split(" ")[0]}.</h1><p>Manage your profile and keep track of every considered piece.</p></div>
            <button type="button" className="account-logout" onClick={logout}><LogOut size={15} /> {t.signOut}</button>
          </div>
          <div className="account-dashboard__grid">
            <section className="account-panel">
              <div className="account-panel__header"><span className="label">Profile</span><span className="account-verified">{user.isEmailVerified && <Check size={13} />} Email verified</span></div>
              <form className="account-profile-form" onSubmit={saveProfile}>
                <label>{t.email}<input value={user.email} readOnly /></label>
                <label>Name<input value={form.name || ""} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
                <label>{t.phone}<input type="tel" value={form.phone || ""} onChange={(event) => setForm({ ...form, phone: event.target.value })} required /></label>
                <label>{t.telegram}<input value={form.telegramUsername || ""} onChange={(event) => setForm({ ...form, telegramUsername: event.target.value })} required /></label>
                <button type="submit" className="account-submit" disabled={saving}>{saving ? <LoaderCircle className="auth-spinner" size={16} /> : <><Save size={15} /> Save profile</>}</button>
                {message && <small className="account-feedback">{message}</small>}
              </form>
            </section>
            <section className="account-panel">
              <div className="account-panel__header"><span className="label">Order history</span><span>{orders.length} order{orders.length === 1 ? "" : "s"}</span></div>
              {!orders.length ? <div className="account-empty"><ShoppingBag size={24} /><p>Your order history is waiting for its first chapter.</p><Link to="/shop">Explore collection <ArrowRight size={15} /></Link></div> : (
                <div className="account-orders">{orders.map((order) => {
                  const totalPrice = Number(order.totalPrice ?? order.total ?? 0);
                  const itemCount = Array.isArray(order.items) ? order.items.length : 0;
                  return (
                    <article className="account-order" key={order._id}>
                      <div>
                        <strong>#{order.orderNumber || order._id}</strong>
                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div>
                        <span className={`order-status order-status--${order.status || "pending"}`}>{order.status || "pending"}</span>
                        <strong>${totalPrice.toFixed(2)}</strong>
                      </div>
                      <small>{itemCount} piece{itemCount === 1 ? "" : "s"}</small>
                    </article>
                  );
                })}</div>
              )}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Account;