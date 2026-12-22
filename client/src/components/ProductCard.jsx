
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../utils/formatCurrency";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please register or login to add products to your cart.");
      navigate("/login");
      return;
    }

    if (user.role !== "buyer") {
      toast.error("Only buyer accounts can add products to cart.");
      return;
    }

    if (product.stock <= 0) {
      toast.error("This product is out of stock.");
      return;
    }

    addToCart(product);
    toast.success("Product added to cart!");
  };

  return (
    <div className="card product-card">
      <Link to={`/products/${product._id}`}>
        <div className="product-image">
          <img
            src={product.imageUrl || "https://placehold.co/600x400?text=Product"}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/600x400?text=Image+Unavailable";
            }}
          />
        </div>

        <div className="product-info">
          <span className="product-category">
            {product.category}
          </span>

          <h3>{product.name}</h3>

          <p className="product-price">
            {formatCurrency(product.price)}
          </p>

          <p>
            {product.stock > 0
              ? `${product.stock} available`
              : "Out of stock"}
          </p>
        </div>
      </Link>

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleAddToCart}
        disabled={product.stock <= 0}
      >
        <ShoppingCart size={18} />
        {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
};

export default ProductCard;
