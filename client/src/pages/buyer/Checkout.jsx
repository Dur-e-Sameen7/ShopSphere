
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    phone: "",
    address: "",
    city: ""
  });

  const [loading, setLoading] = useState(false);

  const submitOrder = async (e) => {
    e.preventDefault();

    if (!cart.length) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      setLoading(true);

      await api.post("/orders", {
        items: cart.map((item) => ({
          productId: item._id,
          quantity: item.quantity
        })),
        shippingAddress: address
      });

      clearCart();
      toast.success("Your order has been placed");
      navigate("/orders");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Checkout failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <div className="container py-12">
        Your cart is empty.{" "}
        <Link className="text-indigo-600" to="/">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <form onSubmit={submitOrder} className="card space-y-4">
          <h2 className="text-xl font-bold">Shipping Information</h2>

          {[
            ["fullName", "Full name"],
            ["phone", "Phone number"],
            ["address", "Street address"],
            ["city", "City"]
          ].map(([key, label]) => (
            <label key={key} className="block">
              <span className="block mb-2 text-sm">{label}</span>

              <input
                className="input"
                required
                value={address[key]}
                onChange={(e) =>
                  setAddress({ ...address, [key]: e.target.value })
                }
              />
            </label>
          ))}

          <p className="text-sm text-slate-500">
            Payment method: Cash on Delivery (COD)
          </p>

          <button className="btn w-full" disabled={loading}>
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </form>

        <aside className="card h-fit">
          <h2 className="font-bold text-xl">Your Order</h2>

          {cart.map((item) => (
            <div
              key={item._id}
              className="flex justify-between gap-3 mt-4 text-sm"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}

          <div className="border-t mt-5 pt-5 flex justify-between font-bold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
