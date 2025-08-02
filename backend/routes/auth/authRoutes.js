const express = require("express");
const router = express.Router();
const authController = require("../../controllers/authController");
const verifyEmailController= require("../../controllers/verifyEmail")

// Register a new user
router.post("/register", authController.registerUser);

// Login a user
router.post("/login", authController.loginUser);

// Logout a user (this is handled on the client-side)
router.post("/logout", authController.logoutUser);

// Verify email with token
router.get("/verify-email", verifyEmailController.verifyEmail);  // New route for email verification


module.exports = router;
