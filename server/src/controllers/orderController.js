import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { cancelOrder } from "../utils/cancelOrder.js";

export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty"
      });
    }

    const requiredAddressFields = [
      "fullName",
      "phone",
      "address",
      "city"
    ];

    if (
      !shippingAddress ||
      requiredAddressFields.some(
        (field) => !shippingAddress[field]?.trim()
      )
    ) {
      return res.status(400).json({
        message: "Complete shipping address is required"
      });
    }

    // Combine duplicate product IDs into one quantity.
    const quantities = new Map();

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (
        !item.productId ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid cart item"
        });
      }

      const key = String(item.productId);

      quantities.set(
        key,
        (quantities.get(key) || 0) + quantity
      );
    }

    const productIds = [...quantities.keys()];

    const products = await Product.find({
      _id: { $in: productIds },
      isActive: true
    });

    if (products.length !== productIds.length) {
      return res.status(400).json({
        message: "One or more products are unavailable"
      });
    }

    const sellerGroups = new Map();

    for (const product of products) {
      const quantity = quantities.get(String(product._id));

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`
        });
      }

      const sellerId = String(product.seller);

      if (!sellerGroups.has(sellerId)) {
        sellerGroups.set(sellerId, []);
      }

      sellerGroups.get(sellerId).push({
        product,
        quantity
      });
    }

    // Check all stock before updating any stock.
    for (const product of products) {
      const quantity = quantities.get(String(product._id));

      const updated = await Product.findOneAndUpdate(
        {
          _id: product._id,
          isActive: true,
          stock: { $gte: quantity }
        },
        {
          $inc: { stock: -quantity }
        },
        { new: true }
      );

      if (!updated) {
        // Restore stock already deducted if a later update fails.
        for (const previous of products) {
          if (String(previous._id) === String(product._id)) break;

          const previousQuantity = quantities.get(
            String(previous._id)
          );

          await Product.updateOne(
            { _id: previous._id },
            { $inc: { stock: previousQuantity } }
          );
        }

        return res.status(400).json({
          message: "Stock changed during checkout. Please retry."
        });
      }
    }

    const createdOrders = [];

    for (const [sellerId, sellerItems] of sellerGroups) {
      const orderItems = sellerItems.map(({ product, quantity }) => ({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity
      }));

      const totalAmount = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const order = await Order.create({
        buyer: req.user._id,
        seller: sellerId,
        items: orderItems,
        shippingAddress,
        totalAmount,
        paymentMethod: "COD"
      });

      createdOrders.push(order);
    }

    res.status(201).json({
      message: "Order placed successfully",
      orders: createdOrders
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      buyer: req.user._id
    })
      .populate("seller", "storeName name")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelMyOrder = async (req, res) => {
  try {
    const order = await cancelOrder({
      _id: req.params.id,
      buyer: req.user._id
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
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};