import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const response = await api.get("/admin/orders", {
        params: status === "all" ? {} : { status }
      });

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
  }, [status]);

  const updateOrder = async (id, action) => {
    try {
      await api.patch(`/admin/orders/${id}/${action}`);
      toast.success(`Order ${action} successful`);
      await loadOrders();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Order update failed"
      );
    }
  };

  if (loading) return <p className="container py-10">Loading orders...</p>;

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold">Manage Orders</h1>

      <select
        className="input max-w-xs mt-5"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="all">All Orders</option>
        <option value="pending">Pending</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <div className="space-y-4 mt-6">
        {orders.map((order) => (
          <div className="card" key={order._id}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="font-bold">
                  Order #{order._id.slice(-8)}
                </h2>
                <p className="text-sm text-slate-500">
                  Buyer: {order.buyer?.name}
                </p>
                <p className="text-sm text-slate-500">
                  Seller: {order.seller?.storeName || order.seller?.name}
                </p>
              </div>
              <span className="capitalize">{order.status}</span>
            </div>

            <p className="font-bold mt-4">
              Total: ${order.totalAmount.toFixed(2)}
            </p>

            <div className="flex gap-3 mt-4">
              {order.status === "shipped" && (
                <button
                  className="btn"
                  onClick={() => updateOrder(order._id, "deliver")}
                >
                  Mark Delivered
                </button>
              )}

              {order.status === "pending" && (
                <button
                  className="text-red-600 font-semibold"
                  onClick={() => updateOrder(order._id, "cancel")}
                >
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        ))}

        {orders.length === 0 && <p>No orders found.</p>}
      </div>
    </div>
  );
}