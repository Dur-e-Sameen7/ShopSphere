import mongoose from "mongoose";

export const CATEGORIES = [
  "Kitchen",
  "Decor",
  "Bedding",
  "Lighting",
  "Storage"
];

const productSchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    price: {
      type: Number,
      required: true,
      min: 1
    },

    category: {
      type: String,
      enum: CATEGORIES,
      required: true
    },

    imageUrl: {
      type: String,
      default: ""
    },

    stock: {
      type: Number,
      required: true,
      min: 0
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);