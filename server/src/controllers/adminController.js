import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { cancelOrder } from "../utils/cancelOrder.js";

export const getUsers = async (req, res) => {
  const filter = {};

  if (req.query.role) {
    filter.role = req.query.role;
  }

  const users = await User.find(filter)
    .select("-password -refreshToken")
    .sort({ createdAt: -1 });

  res.json({ users });
};

export const approveSeller = async (req, res) => {
  const seller = await User.findOneAndUpdate(
    {
      _id: req.params.id,
      role: "seller"
    },
    {
      isApproved: true
    },
    { new: true }
  ).select("-password -refreshToken");

  if (!seller) {
    return res.status(404).json({
      message: "Seller not found"
    });
  }

  res.json({
    message: "Seller approved",
    seller
  });
};

export const blockUser = async (req, res) => {
  if (typeof req.body.isBlocked !== "boolean") {
    return res.status(400).json({
      message: "isBlocked must be true or false"
    });
  }

  const user = await User.findOneAndUpdate(
    {
      _id: req.params.id,
      role: { $ne: "admin" }
    },
    {
      isBlocked: req.body.isBlocked
    },
    { new: true }
  ).select("-password -refreshToken");

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.json({
    message: user.isBlocked ? "User blocked" : "User unblocked",
    user
  });
};

export const getAdminProducts = async (req, res) => {
  const products = await Product.find()
    .populate("seller", "name storeName email")
    .sort({ createdAt: -1 });

  res.json({ products });
};

export const hideProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true }
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json({
    message: "Product hidden",
    product
  });
};

export const getAdminOrders = async (req, res) => {
  const filter = {};

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const orders = await Order.find(filter)
    .populate("buyer", "name email")
    .populate("seller", "name storeName")
    .sort({ createdAt: -1 });

  res.json({ orders });
};

export const deliverOrder = async (req, res) => {
  const order = await Order.findOneAndUpdate(
    {
      _id: req.params.id,
      status: "shipped"
    },
    {
      status: "delivered"
    },
    { new: true }
  );

  if (!order) {
    return res.status(404).json({
      message: "Shipped order not found"
    });
  }

  res.json({
    message: "Order delivered",
    order
  });
};

export const cancelAdminOrder = async (req, res) => {
  const order = await cancelOrder({
    _id: req.params.id
  });

  if (!order) {
    return res.status(404).json({
      message: "Pending order not found"
    });
  }

  res.json({
    message: "Order cancelled",
    order
  });
};

export const getAdminStats = async (req, res) => {
  const [
    totalUsers,
    totalBuyers,
    totalSellers,
    pendingSellers,
    totalProducts,
    activeProducts,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    revenueResult
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "buyer" }),
    User.countDocuments({ role: "seller" }),
    User.countDocuments({
      role: "seller",
      isApproved: false
    }),
    Product.countDocuments(),
    Product.countDocuments({ isActive: true }),
    Order.countDocuments(),
    Order.countDocuments({ status: "pending" }),
    Order.countDocuments({ status: "delivered" }),
    Order.aggregate([
      { $match: { status: "delivered" } },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" }
        }
      }
    ])
  ]);

  res.json({
    stats: {
      totalUsers,
      totalBuyers,
      totalSellers,
      pendingSellers,
      totalProducts,
      activeProducts,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      revenue: revenueResult[0]?.total || 0
    }
  });
};