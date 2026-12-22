import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const response = await api.get("/seller/orders");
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

  const updateOrder = async (id, action) => {
    try {
      await api.patch(`/seller/orders/${id}/${action}`);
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
      <h1 className="text-3xl font-bold mb-7">Seller Orders</h1>

      <div className="space-y-5">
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
              </div>
              <span className="capitalize">{order.status}</span>
            </div>

            <div className="mt-4">
              {order.items.map((item, index) => (
                <p key={index} className="text-sm">
                  {item.name} × {item.quantity}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap justify-between items-center mt-5">
              <strong>${order.totalAmount.toFixed(2)}</strong>

              {order.status === "pending" && (
                <div className="flex gap-3">
                  <button
                    className="btn"
                    onClick={() => updateOrder(order._id, "ship")}
                  >
                    Ship
                  </button>

                  <button
                    className="text-red-600 font-semibold"
                    onClick={() => updateOrder(order._id, "cancel")}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {orders.length === 0 && <p>No orders found.</p>}
      </div>
    </div>
  );
}