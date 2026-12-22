
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function Cart() {
  const {
    cart,
    total,
    updateQuantity,
    removeFromCart
  } = useCart();

  if (!cart.length) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <Link to="/" className="btn mt-5">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item._id} className="card flex gap-4 items-center">
              <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex-1">
                <h2 className="font-bold">{item.name}</h2>
                <p>{formatCurrency(item.price)}</p>

                <div className="flex flex-wrap gap-3 mt-2 items-center">
                  <input
                    className="input w-20"
                    type="number"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item._id, Number(e.target.value))
                    }
                  />

                  <button
                    className="text-red-600 text-sm"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <strong>
                {formatCurrency(item.price * item.quantity)}
              </strong>
            </div>
          ))}
        </div>

        <aside className="card h-fit">
          <h2 className="font-bold text-xl">Order Summary</h2>

          <div className="flex justify-between mt-5">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <Link to="/checkout" className="btn w-full mt-6">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
