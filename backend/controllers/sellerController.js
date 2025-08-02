const Seller = require('../models/sellerModel');
const User = require('../models/userModel');

// Create a seller profile
exports.createSeller = async (req, res) => {
  try {
    const { user, storeName, description } = req.body;

    // Find the user by ID
    const userExist = await User.findById(user);
    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if the user is already a seller
    if (userExist.seller) {
      return res.status(400).json({ message: "User is already a seller" });
    }

    // Create a new seller profile
    const newSeller = new Seller({
      user: user, // Link to the User who is becoming a seller
      storeName,
      description
    });

    await newSeller.save();

    // Update the user's document to link it with the seller profile
    userExist.seller = newSeller._id;
    await userExist.save();

    res.status(201).json({
      message: "Seller profile created successfully",
      seller: newSeller
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get seller details by ID
exports.getSellerById = async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id)
      .populate('user')  // Populate the User document linked to the seller
      .populate('offers') // Populate the offers associated with the seller
      .populate('products'); // Populate the products listed by the seller

    if (!seller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    res.status(200).json(seller);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update seller profile information
exports.updateSeller = async (req, res) => {
  try {
    const { storeName, description } = req.body;

    // Find the seller and update details
    const updatedSeller = await Seller.findByIdAndUpdate(
      req.params.id,
      { storeName, description },
      { new: true } // Return the updated seller
    );

    if (!updatedSeller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    res.status(200).json({
      message: "Seller profile updated successfully",
      seller: updatedSeller
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete seller profile
exports.deleteSeller = async (req, res) => {
  try {
    const seller = await Seller.findByIdAndDelete(req.params.id);

    if (!seller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    // Optionally, remove the seller reference from the user's document
    const user = await User.findById(seller.user);
    user.seller = null; // Clear the seller reference from the User
    await user.save();

    res.status(200).json({ message: "Seller profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all sellers
exports.getAllSellers = async (req, res) => {
  try {
    const sellers = await Seller.find()
      .populate('user')  // Populate user details
      .populate('offers') // Populate offers associated with each seller
      .populate('products'); // Populate products associated with each seller

    res.status(200).json(sellers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
