const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, default: "" }, // Optional phone number
  birthdate: { type: Date, default: null }, // Optional birthdate
});

module.exports = mongoose.model("Profile", profileSchema);
