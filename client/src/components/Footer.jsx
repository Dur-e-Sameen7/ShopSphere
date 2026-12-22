
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Mail,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* BRAND */}
        <div>
          <Link to="/" className="footer-brand">
            <ShoppingBag
              size={23}
              style={{
                display: "inline",
                marginRight: 8,
                verticalAlign: "middle",
              }}
            />
            ShopSphere
          </Link>

          <p className="footer-description">
            Discover beautiful home essentials, elegant decorations
            and everyday products. Make every corner of your home
            feel special with ShopSphere.
          </p>
        </div>

        {/* EXPLORE */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/">Shop Products</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        {/* ACCOUNT */}
        <div className="footer-column">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/seller">Seller Dashboard</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-column">
          <h3>Connect With Us</h3>

          <a href="mailto:support@shopsphere.com">
            <Mail
              size={14}
              style={{ display: "inline", marginRight: 7 }}
            />
            Email Us
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopSphere. All rights reserved.
        </p>

        <p>
          Made with{" "}
          <Heart
            size={13}
            style={{
              display: "inline",
              color: "#ef7373",
              verticalAlign: "middle",
            }}
          />{" "}
          for beautiful homes.
        </p>
      </div>
    </footer>
  );
}
