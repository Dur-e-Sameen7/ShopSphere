
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  ShoppingCart,
  Store,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setMenuOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="shop-navbar">
      <nav className="shop-navbar-container">
        <Link to="/" className="shop-brand" onClick={closeMenu}>
          <span className="shop-brand-icon">
            <Store size={23} />
          </span>
          <span>ShopSphere</span>
        </Link>

        <button
          type="button"
          className="shop-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`shop-navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            Shop
          </Link>

          {user?.role === "buyer" && (
            <Link to="/orders" onClick={closeMenu}>
              My Orders
            </Link>
          )}

          {user?.role === "seller" && (
            <Link to="/seller" onClick={closeMenu}>
              Seller Panel
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/admin" onClick={closeMenu}>
              Admin Panel
            </Link>
          )}

          <Link
            to="/cart"
            className="shop-cart-link"
            onClick={closeMenu}
          >
            <ShoppingCart size={19} />
            <span>Cart</span>
            <span className="shop-cart-count">{count}</span>
          </Link>

          {user ? (
            <>
              <span className="shop-user-name">
                {user.name}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="shop-logout-button"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>
                Login
              </Link>

              <Link
                to="/register"
                className="shop-register-button"
                onClick={closeMenu}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
