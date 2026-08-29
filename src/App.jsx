import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import Category from "./pages/Category/Category";
import Product from "./pages/Product/Product";
import Cart from "./pages/Cart/Cart";
import Favorites from "./pages/Favorites/Favorites";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Account from "./pages/Account/Account";

// New Backend Integrated Components
import AdminPanel from "./components/adminPanel/adminPanel";
import Auth from "./auth/Auth";

function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "40px 20px",
        background: "var(--color-bg)",
        color: "var(--color-dark)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "760px",
          textAlign: "center",
        }}
      >
        <span
          style={{
            display: "block",
            marginBottom: "20px",
            color: "var(--color-muted)",
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          NEZÉR / 404
        </span>

        <h1
          style={{
            margin: 0,
            color: "var(--color-dark)",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(64px, 11vw, 150px)",
            fontWeight: 400,
            lineHeight: 0.8,
            letterSpacing: "-0.05em",
          }}
        >
          Lost in
          <br />
          space.
        </h1>

        <p
          style={{
            maxWidth: "420px",
            margin: "28px auto 0",
            color: "var(--color-muted)",
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.7,
          }}
        >
          The page you're looking for doesn't exist, or it may
          have moved somewhere else.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "48px",
            marginTop: "32px",
            padding: "0 24px",
            background: "var(--color-dark)",
            color: "var(--color-white)",
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Return home
        </Link>
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/shop" element={<Shop />} />

      <Route
        path="/category/:category"
        element={<Category />}
      />

      <Route
        path="/product/:slug"
        element={<Product />}
      />

      <Route path="/cart" element={<Cart />} />

      <Route
        path="/favorites"
        element={<Favorites />}
      />

      <Route path="/about" element={<About />} />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/account"
        element={<Account />}
      />

      {/* Backend & Admin Routes */}
      <Route path="/admin" element={<AdminPanel />} />
      
      <Route path="/auth" element={<Auth />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;