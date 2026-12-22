import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { CATEGORIES } from "../models/Product.js";
import { cancelOrder } from "../utils/cancelOrder.js";

export const getSellerProducts = async (req, res) => {
  const products = await Product.find({
    seller: req.user._id
  }).sort({ createdAt: -1 });

  res.json({ products });
};

export const createSellerProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      imageUrl,
      stock
    } = req.body;

    if (
      !name?.trim() ||
      !CATEGORIES.includes(category) ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 1 ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        message: "Please provide valid product information"
      });
    }

    const product = await Product.create({
      seller: req.user._id,
      name,
      description,
      price: Number(price),
      category,
      imageUrl: imageUrl || "",
      stock: Number(stock)
    });

    res.status(201).json({
      message: "Product created",
      product
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateSellerProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      seller: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const allowed = [
      "name",
      "description",
      "price",
      "category",
      "imageUrl",
      "stock"
    ];

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        product[key] = req.body[key];
      }
    }

    await product.save();

    res.json({
      message: "Product updated",
      product
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteSellerProduct = async (req, res) => {
  const product = await Product.findOneAndDelete({
    _id: req.params.id,
    seller: req.user._id
  });

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json({ message: "Product deleted" });
};

export const getSellerOrders = async (req, res) => {
  const orders = await Order.find({
    seller: req.user._id
  })
    .populate("buyer", "name email")
    .sort({ createdAt: -1 });

  res.json({ orders });
};

export const shipSellerOrder = async (req, res) => {
  const order = await Order.findOneAndUpdate(
    {
      _id: req.params.id,
      seller: req.user._id,
      status: "pending"
    },
    {
      status: "shipped"
    },
    { new: true }
  );

  if (!order) {
    return res.status(404).json({
      message: "Pending order not found"
    });
  }

  res.json({
    message: "Order shipped",
    order
  });
};

export const cancelSellerOrder = async (req, res) => {
  const order = await cancelOrder({
    _id: req.params.id,
    seller: req.user._id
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