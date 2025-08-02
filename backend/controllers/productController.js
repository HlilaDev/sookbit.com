const Product = require('../models/productModel');
const mongoose = require('mongoose');


// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, category, subcategory, image } = req.body;

    // Create a new product instance
    const newProduct = new Product({
      name,
      description,
      category,
      subcategory,
      image // Default image will be used if not provided
    });


    await newProduct.save();
console.log("helooooo");
    res.status(201).json({
      message: "Product created successfully",
      product: newProduct
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('category')  // Populating category info
      .populate('subcategory'); // Populating subcategory info

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category')  // Populating category info
      .populate('subcategory'); // Populating subcategory info

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product by ID
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, category, subcategory, image } = req.body;

    // Update the product with the new details
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, category, subcategory, image },
      { new: true }  // This ensures that the updated product is returned
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product by ID
exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get products by subcategory ID
exports.getProductsBySubcategory = async (req, res) => {
  try {
    const subcategoryId = req.params.id;

    // Validate the subcategory ID
    if (!mongoose.Types.ObjectId.isValid(subcategoryId)) {
      return res.status(400).json({ message: "Invalid subcategory ID" });
    }

    const products = await Product.find({ subcategory: subcategoryId })
      .populate('category')  // Populating category info
      .populate('subcategory'); // Populating subcategory info

    if (products.length === 0) {
      return res.status(404).json({ 
        message: "No products found for this subcategory",
        products: [] // Return empty array for consistency
      });
    }

    res.status(200).json({
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({ 
      message: "Error fetching products by subcategory",
      error: error.message 
    });
  }
};