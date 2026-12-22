
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

// Product images organized by category
const categoryImages = {
  Kitchen: [
    "https://goodkinsmen.com/cdn/shop/files/8703c2a9eb0e4cb55e2c546330162a03.png?v=1771441150&width=3840",
    "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800"
  ],

  Decor: [
    "https://i.etsystatic.com/62946344/r/il/81edd9/7502306439/il_fullxfull.7502306439_ijds.jpg",
    "https://i.etsystatic.com/63468044/r/il/5c525a/7552104123/il_794xN.7552104123_epqx.jpg"
  ],

  Bedding: [
    "https://fergusonsirishlinen.com/cdn/shop/files/finest-linen-duvet-covers-euuk-sizes-4735823.webp?v=1751317691&width=500",
    "https://image.made-in-china.com/318f0j00qEaRhALzVWkY/LinenBeddingSet-mp4.webp"
  ],

  Lighting: [
    "https://miro.medium.com/v2/da%3Atrue/resize%3Afit%3A1200/0%2AxFh2Ub2ay-hoVYOa"
  ],

  Storage: [
    "https://www.montelu.com/cdn/shop/collections/mitch_720_x_1080_px.png?v=1764985093&width=2048",
    "https://static.wixstatic.com/media/11062b_71bda120170c4c30afd7a3aea3d1ced5~mv2.jpg/v1/fill/w_1000%2Ch_667%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/11062b_71bda120170c4c30afd7a3aea3d1ced5~mv2.jpg"
  ]
};

// Updated product prices in PKR
const products = [
  ["Modern Kitchen Set", "Kitchen", 4500, 20],
  ["Decorative Vase", "Decor", 3500, 15],
  ["Soft Bedding Set", "Bedding", 8500, 12],
  ["Table Lamp", "Lighting", 4000, 18],
  ["Storage Organizer", "Storage", 2800, 30],
  ["Ceramic Bowl Set", "Kitchen", 3200, 10],
  ["Wall Decoration", "Decor", 5500, 8],
  ["Cotton Pillow Set", "Bedding", 3800, 20],
  ["Pendant Light", "Lighting", 7500, 6],
  ["Storage Basket", "Storage", 2200, 25],
  ["Cooking Utensils", "Kitchen", 2500, 15],
  ["Decorative Frame", "Decor", 1800, 30],
  ["Bed Cover", "Bedding", 6500, 10],
  ["Desk Light", "Lighting", 3500, 12],
  ["Shelf Organizer", "Storage", 4200, 14]
];

const seedData = async () => {
  try {
    await connectDB();

    // 1. CREATE ADMIN
    const adminEmail = "admin@shopsphere.com";

    let admin = await User.findOne({ email: adminEmail });

    if (!admin) {
      admin = await User.create({
        name: "ShopSphere Admin",
        email: adminEmail,
        password: "Admin12345",
        role: "admin",
        isApproved: true
      });

      console.log("Admin created");
    } else {
      console.log("Admin already exists");
    }

    // 2. CREATE APPROVED SELLER
    const sellerEmail = "seller@shopsphere.com";

    let seller = await User.findOne({ email: sellerEmail });

    if (!seller) {
      seller = await User.create({
        name: "Demo Seller",
        email: sellerEmail,
        password: "Seller12345",
        role: "seller",
        storeName: "Home Essentials",
        isApproved: true
      });

      console.log("Approved seller created");
    } else {
      console.log("Approved seller already exists");
    }

    // 3. CREATE PENDING SELLER
    const pendingEmail = "pending@shopsphere.com";

    const pendingSeller = await User.findOne({
      email: pendingEmail
    });

    if (!pendingSeller) {
      await User.create({
        name: "Pending Seller",
        email: pendingEmail,
        password: "Seller12345",
        role: "seller",
        storeName: "Pending Store",
        isApproved: false
      });

      console.log("Pending seller created");
    } else {
      console.log("Pending seller already exists");
    }

    // 4. CREATE BUYER
    const buyerEmail = "buyer@shopsphere.com";

    const buyer = await User.findOne({ email: buyerEmail });

    if (!buyer) {
      await User.create({
        name: "Demo Buyer",
        email: buyerEmail,
        password: "Buyer12345",
        role: "buyer",
        isApproved: true
      });

      console.log("Buyer created");
    } else {
      console.log("Buyer already exists");
    }

    // 5. CREATE OR UPDATE PRODUCTS
    const categoryIndexes = {
      Kitchen: 0,
      Decor: 0,
      Bedding: 0,
      Lighting: 0,
      Storage: 0
    };

    for (const [name, category, price, stock] of products) {
      const images = categoryImages[category];

      const imageIndex =
        categoryIndexes[category] % images.length;

      const imageUrl = images[imageIndex];

      categoryIndexes[category]++;

      const existingProduct = await Product.findOne({
        seller: seller._id,
        name
      });

      if (!existingProduct) {
        await Product.create({
          seller: seller._id,
          name,
          description: `${name} from ${seller.storeName}.`,
          category,
          price,
          stock,
          imageUrl
        });

        console.log(`Created: ${name} - PKR ${price}`);
      } else {
        // Update price of existing product
        existingProduct.price = price;

        // Add image only if no image already exists
        if (!existingProduct.imageUrl) {
          existingProduct.imageUrl = imageUrl;
        }

        await existingProduct.save();

        console.log(`Updated: ${name} - PKR ${price}`);
      }
    }

    // 6. DEMO LOGIN DETAILS
    console.log("\n================================");
    console.log("       SHOPSPHERE ACCOUNTS");
    console.log("================================");

    console.log("Admin:");
    console.log("admin@shopsphere.com / Admin12345");

    console.log("\nApproved Seller:");
    console.log("seller@shopsphere.com / Seller12345");

    console.log("\nBuyer:");
    console.log("buyer@shopsphere.com / Buyer12345");

    console.log("\nPending Seller:");
    console.log("pending@shopsphere.com / Seller12345");

    console.log("\nAll product prices updated successfully!");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seed failed:", error);

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedData();
