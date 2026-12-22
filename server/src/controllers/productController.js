import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  try {
    const { search = "", category, page = 1 } = req.query;

    const filter = { isActive: true };

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const limit = 12;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("seller", "storeName name")
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * limit)
        .limit(limit),

      Product.countDocuments(filter)
    ]);

    res.json({
      products,
      page: currentPage,
      totalPages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      isActive: true
    }).populate("seller", "storeName name");

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({ product });
  } catch (error) {
    res.status(400).json({ message: "Invalid product ID" });
  }
};