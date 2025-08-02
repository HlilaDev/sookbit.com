const express = require("express");
const router = express.Router();

const userRoutes = require("./users/userRoutes");
const authRoutes = require("./auth/authRoutes");
const categoryRoutes = require("./categories/categoryRoutes");
const subcategoryRoutes = require("./categories/subcategoryRoutes");
const productRoutes = require('./products/productRoutes')
const sellerRoutes = require('./users/sellerRouter')
const offerRoutes = require('./offers/offerRoutes')
const uploadRouter = require('./cloudinary/cloudinaryRoutes')

// Use the imported routes
router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use('/categories', categoryRoutes);
router.use('/subcategories', subcategoryRoutes);
router.use('/products', productRoutes);  
router.use('/sellers', sellerRoutes);  
router.use('/offers', offerRoutes);  
router.use('/api/images', uploadRouter); // Changed from app.use to router.use

// Health Check Route
router.get("/health", (req, res) => {
  res.status(200).json({ message: "API is up and running!" });
});

// Error Handling for Invalid Routes
router.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// General Error Handling Middleware
router.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

module.exports = router;