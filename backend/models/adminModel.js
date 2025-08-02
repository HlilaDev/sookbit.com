const mongoose = require('mongoose');

// Define the admin schema
const adminSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // Associe cet admin/modérateur à un utilisateur spécifique
    required: true,
    unique: true  // Chaque utilisateur ne peut avoir qu'un seul rôle d'admin
  },
  role: {
    type: String,
    enum: ['admin', 'moderator'],
    required: true
  },
  permissions: {
    type: [String], // Liste des permissions supplémentaires associées à ce rôle
    default: ['manage-categories', 'manage-users']  // Par défaut, l'admin peut gérer les catégories et les utilisateurs
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true }); // Ajoute createdAt et updatedAt automatiquement

// Create and export the Admin model
module.exports = mongoose.model('Admin', adminSchema);
