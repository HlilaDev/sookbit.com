const express = require("express");
const router = express.Router();
const userController = require("../../controllers/userController");
const { verifyToken } = require("../../middleware/verifyToken");

// Get all users
router.get("/",  userController.getAllUsers);

// Get a single user by ID
router.get("/:id", userController.getUserById);

// Update a user
router.put("/:id", verifyToken, userController.updateUser);

// Delete a user
router.delete("/:id", userController.deleteUser);

module.exports = router;
