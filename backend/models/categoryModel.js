const mongoose = require('mongoose');
const slugify = require('slugify');

// Définir le schéma de la catégorie
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  slug: {
    type: String,
    //required: true,
    unique: true, // Garantit l'unicité du slug
    lowercase: true, // Met le slug en minuscules
    trim: true // Enlève les espaces inutiles
  },
  description: {
    type: String,
    required: true,
    minlength: 10,  // Optionnel : Assure que la description n'est pas trop courte
    maxlength: 500  // Optionnel : Longueur maximale de la description
  }
}, { timestamps: true }); // Ajoute automatiquement les champs createdAt et updatedAt

// Middleware pour générer automatiquement le slug avant de sauvegarder
categorySchema.pre('save', function(next) {
  if (this.isModified('name') || this.isNew) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Category', categorySchema);
