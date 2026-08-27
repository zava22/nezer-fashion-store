import { useState } from "react";
import {
  ArrowRight,
  Heart,
  LockKeyhole,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { useCart } from "../../hooks/useCart";
import { useFavorites } from "../../hooks/useFavorites";

import "./Account.css";

const accountLinks = [
  {
    id: "orders",
    icon: ShoppingBag,
    title: "Orders",
    description: "Track your purchases and order history.",
  },
  {
    id: "favorites",
    icon: Heart,
    title: "Favorites",
    description: "Return to pieces you've saved.",
    path: "/favorites",
  },
  {
    id: "profile",
    icon: UserRound,
    title: "Profile",
    description: "Your personal information and preferences.",
  },
];

function Account() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  const { totalQuantity } = useCart();
  const { favoriteCount } = useFavorites();

  const handleSubmit = (event) => {
    event.preventDefault();

    setIsSignedIn(true);
  };

  if (!isSignedIn) {
    return (
      <div className="account-page">
        <Header />

        <main>
          <section className="account-login">
            <div className="container">
              <div className="account-login__inner">
                <span className="label">NEZÉR / Account</span>

                <h1 className="display-md">
                  Welcome
                  <br />
                  back.
                </h1>

                <p className="account-login__intro">
                  Sign in to access your orders, saved pieces and
                  personal preferences.
                </p>

                <form
                  className="account-login__form"
                  onSubmit={handleSubmit}
                >
                  <div className="account-field">
                    <label htmlFor="account-email">
                      Email address
                    </label>

                    <input
                      id="account-email"
                      name="email"
                      type="email"
                      placeholder="Your email"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label htmlFor="account-password">
                      Password
                    </label>

                    <input
                      id="account-password"
                      name="password"
                      type="password"
                      placeholder="Your password"
                      autoComplete="current-password"
                      required
                    />
                  </div>

                  <div className="account-login__options">
                    <label className="account-remember">
                      <input type="checkbox" />
                      <span>Remember me</span>
                    </label>

                    <button
                      type="button"
                      className="account-forgot"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="account-submit"
                  >
                    <span>Sign in</span>

                    <ArrowRight
                      size={17}
                      strokeWidth={1.25}
                    />
                  </button>
                </form>

                <div className="account-login__divider">
                  <span />
                  <span>or</span>
                  <span />
                </div>

                <button
                  type="button"
                  className="account-guest"
                  onClick={() => setIsSignedIn(true)}
                >
                  Continue as guest
                </button>

                <p className="account-login__note">
                  Account authentication will be connected to
                  the NEZÉR backend later.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="account-page">
      <Header />

      <main>
        <section className="account-dashboard">
          <div className="container-wide">
            <div className="account-dashboard__top">
              <div>
                <span className="label">Your space</span>

                <h1 className="display-md">
                  Welcome
                  <br />
                  to NEZÉR.
                </h1>
              </div>

              <button
                type="button"
                className="account-signout"
                onClick={() => setIsSignedIn(false)}
              >
                Sign out
              </button>
            </div>

            <div className="account-dashboard__grid">
              {accountLinks.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <div className="account-card__top">
                      <div className="account-card__icon">
                        <Icon
                          size={20}
                          strokeWidth={1.25}
                        />
                      </div>

                      {item.id === "orders" && (
                        <span className="account-card__value">
                          {totalQuantity}
                        </span>
                      )}

                      {item.id === "favorites" && (
                        <span className="account-card__value">
                          {favoriteCount}
                        </span>
                      )}
                    </div>

                    <div className="account-card__content">
                      <h2>{item.title}</h2>

                      <p>{item.description}</p>
                    </div>

                    <ArrowRight
                      className="account-card__arrow"
                      size={17}
                      strokeWidth={1.25}
                    />
                  </>
                );

                return item.path ? (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="account-card"
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    type="button"
                    key={item.id}
                    className="account-card"
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="account-security">
          <div className="container-wide">
            <div className="account-security__inner">
              <div className="account-security__icon">
                <LockKeyhole
                  size={21}
                  strokeWidth={1.25}
                />
              </div>

              <div>
                <span className="label">Privacy</span>

                <h2 className="heading-sm">
                  Your account,
                  <br />
                  kept private.
                </h2>

                <p>
                  Authentication, customer information and order
                  history will be handled securely by the future
                  NEZÉR backend.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="account-bottom">
          <div className="container">
            <Link to="/shop">
              <span>Continue exploring NEZÉR</span>

              <ArrowRight
                size={16}
                strokeWidth={1.25}
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Account;