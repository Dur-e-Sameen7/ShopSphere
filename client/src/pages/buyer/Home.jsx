
import { useEffect, useState } from "react";
import {
  Search,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  PackageSearch,
  RefreshCw,
} from "lucide-react";
import api from "../../api/axios";
import ProductCard from "../../components/ProductCard";

const categories = [
  "All",
  "Kitchen",
  "Decor",
  "Bedding",
  "Lighting",
  "Storage",
];

const categoryIcons = {
  All: "✨",
  Kitchen: "🍽️",
  Decor: "🪴",
  Bedding: "🛏️",
  Lighting: "💡",
  Storage: "🧺",
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let controller;
    
    const timer = setTimeout(async () => {
      controller = new AbortController();

      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products", {
          params: {
            search: search.trim(),
            category: category === "All" ? undefined : category,
            page: 1,
          },
          signal: controller.signal,
        });

        setProducts(response.data.products || []);
      } catch (err) {
        if (
          err.code === "ERR_CANCELED" ||
          err.name === "CanceledError"
        ) {
          return;
        }

        setError(
          err.response?.data?.message ||
          "Unable to load products. Please check your connection."
        );
        setProducts([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller?.abort();
    };
  }, [search, category]);

  const scrollToProducts = () => {
    document.getElementById("products-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="home-page">
      <div className="home-container">

        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} />
              <span>WELCOME TO SHOPSPHERE</span>
            </div>

            <h1>
              Make Your Home
              <br />
              <span>Beautiful & Comfortable.</span>
            </h1>

            <p className="hero-description">
              Discover beautiful home essentials, stylish decorations,
              elegant lighting and everyday essentials designed to
              make your space feel special.
            </p>

            <div className="hero-actions">
              <button
                className="hero-primary-btn"
                onClick={scrollToProducts}
              >
                Explore Collection
                <ArrowRight size={18} />
              </button>

              <div className="hero-note">
                <ShoppingBag size={17} />
                <span>Find something you love</span>
              </div>
            </div>
          </div>

          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <div className="hero-floating-card">
            <span className="floating-icon">🏡</span>
            <div>
              <strong>Your Home, Your Style</strong>
              
            </div>
          </div>
        </section>

        {/* CATEGORY SECTION */}
        <section className="home-category-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">BROWSE COLLECTIONS</span>
              <h2>Shop by Category</h2>
              <p>Find the perfect essentials for every corner of your home.</p>
            </div>
          </div>

          <div className="home-categories">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`category-chip ${
                  category === item ? "category-chip-active" : ""
                }`}
                aria-pressed={category === item}
              >
                <span className="category-icon">
                  {categoryIcons[item]}
                </span>
                <span>{item === "All" ? "All Products" : item}</span>
              </button>
            ))}
          </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section
          className="home-products-section"
          id="products-section"
        >
          <div className="products-heading">
            <div>
              <span className="section-eyebrow">OUR COLLECTION</span>
              <h2>
                {category === "All" ? "Explore Products" : category}
              </h2>
              <p>
                Discover products selected to make everyday living better.
              </p>
            </div>

            {!loading && !error && (
              <span className="product-count">
                {products.length} {products.length === 1 ? "Product" : "Products"}
              </span>
            )}
          </div>

          {/* SEARCH BAR */}
          <div className="home-search-wrapper">
            <Search size={20} className="home-search-icon" />

            <input
              type="search"
              className="home-search"
              placeholder="Search for products, decorations, lighting..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />

            {search && (
              <button
                className="clear-search-btn"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          {/* LOADING STATE */}
          {loading && (
            <div className="home-product-grid">
              {[1, 2, 3, 4].map((item) => (
                <div className="product-skeleton" key={item}>
                  <div className="skeleton-image" />
                  <div className="skeleton-line skeleton-short" />
                  <div className="skeleton-line skeleton-long" />
                  <div className="skeleton-line skeleton-price" />
                  <div className="skeleton-button" />
                </div>
              ))}
            </div>
          )}

          {/* ERROR STATE */}
          {!loading && error && (
            <div className="home-message error-message">
              <div className="message-icon">!</div>
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button
                className="message-button"
                onClick={() => {
                  setCategory((current) => current);
                  setSearch((current) => current);
                  window.location.reload();
                }}
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && products.length === 0 && (
            <div className="home-message empty-message">
              <div className="empty-icon">
                <PackageSearch size={36} />
              </div>
              <h3>No products found</h3>
              <p>
                We couldn't find any products matching your search.
                Try another keyword or explore a different category.
              </p>

              <button
                className="message-button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Explore All Products
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* PRODUCT GRID */}
          {!loading && !error && products.length > 0 && (
            <div className="home-product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          )}
        </section>

        {/* BOTTOM BANNER */}
        <section className="home-bottom-banner">
          <div>
            <span>MAKE YOUR SPACE SPECIAL</span>
            <h2>Little Details. Beautiful Living.</h2>
            <p>
              Explore home essentials that bring comfort and style
              into your everyday life.
            </p>
          </div>

          <button onClick={scrollToProducts}>
            Shop Now
            <ArrowRight size={18} />
          </button>
        </section>

      </div>
    </main>
  );
}
