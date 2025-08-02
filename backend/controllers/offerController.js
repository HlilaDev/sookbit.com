const Offer = require('../models/offerModel');
const Product = require('../models/productModel');
const Seller = require('../models/sellerModel');

// Create a new offer
exports.createOffer = async (req, res) => {
  try {
    const { product_id, seller_id, price, quantity, region, delivery_time } = req.body;

    // Validate that the product exists
    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Validate that the seller exists
    const seller = await Seller.findById(seller_id);
    if (!seller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    // Create a new offer for the product and seller
    const newOffer = new Offer({
      product_id,
      seller_id,
      price,
      quantity,
      region,
      delivery_time
    });

    // Save the offer to the database
    await newOffer.save();

    res.status(201).json({
      message: "Offer created successfully",
      offer: newOffer
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all offers (optional: you can filter by seller, product, region, etc.)
exports.getOffers = async (req, res) => {
  try {
    const offers = await Offer.find()
      .populate('product_id')  // Populate the product details for the offer
      .populate('seller_id');  // Populate the seller details for the offer

    res.status(200).json(offers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get offer by ID
exports.getOfferById = async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id)
      .populate('product_id')  // Populate the product details
      .populate('seller_id');  // Populate the seller details

    if (!offer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    res.status(200).json(offer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update offer by ID
exports.updateOffer = async (req, res) => {
  try {
    const { price, quantity, region, delivery_time } = req.body;

    // Find and update the offer
    const updatedOffer = await Offer.findByIdAndUpdate(
      req.params.id,
      { price, quantity, region, delivery_time },
      { new: true } // Return the updated offer
    );

    if (!updatedOffer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    res.status(200).json({
      message: "Offer updated successfully",
      offer: updatedOffer
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete offer by ID
exports.deleteOffer = async (req, res) => {
  try {
    const deletedOffer = await Offer.findByIdAndDelete(req.params.id);

    if (!deletedOffer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    res.status(200).json({ message: "Offer deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
