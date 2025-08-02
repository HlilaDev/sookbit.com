const mongoose = require('mongoose');
const slugify = require('slugify');

// Define the subcategory schema
const subcategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },

    image: {
    type: String, // URL to the product image
    required: true,
    default: 'https://www.eclosio.ong/wp-content/uploads/2018/08/default.png'
  },
  description: {
    type: String,
    required: true,
    minlength: 10,
    maxlength: 500
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  }
}, { timestamps: true });

// Middleware to automatically generate slug before saving
subcategorySchema.pre('save', function(next) {
  if (this.isModified('name') || this.isNew) {
    this.slug = slugify(this.name, { 
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g
    });
  }
  next();
});



module.exports = mongoose.model('Subcategory', subcategorySchema);