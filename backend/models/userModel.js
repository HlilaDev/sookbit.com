const mongoose = require("mongoose");
const Profile = require("./profileModel"); // Import the Profile model

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  level: { 
    type: String, 
    enum: ["beginner", "intermediate", "advanced", "expert"], 
    default: "beginner"
  },
  description: { type: String, default: "" },
  rank: { type: String, default: "bronze" },

  // Reference to Profile schema
  profile: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Profile" // Link to the Profile schema
  },

  offers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Offer" }],
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
  memberSince: { type: Date, default: Date.now },

  // Reference to Seller schema (optional)
  seller: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Seller" // Link to the Seller schema, only for sellers
  },

  // Add isVerified to track email verification
  isVerified: { type: Boolean, default: false }  // Default is false, as user is not verified initially
});

module.exports = mongoose.model("User", userSchema);
