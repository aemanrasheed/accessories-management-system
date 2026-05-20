const Product = require("../models/Product");
const Review = require("../models/Review");

// Mock admin credentials array for prototype viva simulation
let mockAdminCredentials = {
  username: "Umaira",
  password: "adminpassword123"
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    console.log("File:", req.file); 
    console.log("Body:", req.body); 

    const imageUrl = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : "";

    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
      stock: req.body.stock,
      material: req.body.material,
      handmade: req.body.handmade,
      image: imageUrl,
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    // ADDED: build update object from form fields
    const updatedData = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
      stock: req.body.stock,
      material: req.body.material,
    };

    // ADDED: only update image if a new one was uploaded
    if (req.file) {
      updatedData.image = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    await Review.deleteMany({ productId: req.params.id }); 
    res.json({ message: "Product and reviews deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- NEW FUNCTION: Update Admin Credentials ---
const updateAdminCredentials = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (username) mockAdminCredentials.username = username;
    if (password) mockAdminCredentials.password = password;

    console.log("Updated Admin profile memory payload records:", mockAdminCredentials);

    res.status(200).json({
      message: "Credentials updated successfully!",
      username: mockAdminCredentials.username,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server update error" });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateAdminCredentials, // Make sure this is exported at the bottom!
};
