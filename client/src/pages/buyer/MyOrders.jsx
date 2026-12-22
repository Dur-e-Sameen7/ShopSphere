
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { formatCurrency } from "../../utils/formatCurrency";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const response = await api.get("/orders/my");
      setOrders(response.data.orders);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const cancel = async (id) => {
    try {
      await api.patch(`/orders/${id}/cancel`);
      toast.success("Order cancelled");
      await loadOrders();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not cancel order"
      );
    }
  };

  if (loading) {
    return <p className="container py-10">Loading orders...</p>;
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article className="card" key={order._id}>
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <p className="font-bold">
                    Order #{order._id.slice(-8)}
                  </p>

                  <p className="text-sm text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>

                  <p className="text-sm mt-1">
                    Seller: {order.seller?.storeName || order.seller?.name}
                  </p>
                </div>

                <span className="capitalize rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 h-fit">
                  {order.status}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {order.items.map((item, index) => (
                  <p
                    key={`${order._id}-${index}`}
                    className="text-sm"
                  >
                    {item.name} × {item.quantity} —{" "}
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                ))}
              </div>

              <div className="flex justify-between items-center mt-5 border-t pt-4">
                <strong>
                  Total: {formatCurrency(order.totalAmount)}
                </strong>

                {order.status === "pending" && (
                  <button
                    className="text-red-600 font-semibold"
                    onClick={() => cancel(order._id)}
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
