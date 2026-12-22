import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const cancelOrder = async (filter) => {
  const order = await Order.findOneAndUpdate(
    {
      ...filter,
      status: "pending"
    },
    {
      status: "cancelled"
    },
    {
      new: true
    }
  );

  if (!order) return null;

  for (const item of order.items) {
    await Product.updateOne(
      { _id: item.product },
      { $inc: { stock: item.quantity } }
    );
  }

  return order;
};