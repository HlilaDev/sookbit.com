const Subcategory = require('../models/subcategoryModel');
const Category = require('../models/categoryModel');
const mongoose = require('mongoose');


// Create a new subcategory
exports.createSubcategory = async (req, res) => {
  try {
    const { name, description, categoryId ,image } = req.body;

    // Check if category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(400).json({ 
        success: false,
        message: "Category not found" 
      });
    }

    // Check if subcategory already exists under the category
    const existingSubcategory = await Subcategory.findOne({ 
      name, 
      categoryId 
    });
    
    if (existingSubcategory) {
      return res.status(400).json({ 
        success: false,
        message: "Subcategory already exists in this category" 
      });
    }

    // Create the subcategory
    const newSubcategory = new Subcategory({
      name,
      description,
      categoryId,
      image
    });

    await newSubcategory.save();
    
    res.status(201).json({ 
      success: true,
      message: "Subcategory created successfully", 
      data: newSubcategory 
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get all subcategories with optional filtering
exports.getSubcategories = async (req, res) => {
  try {
    // Optional filtering by category
    const filter = {};
    if (req.query.categoryId) {
      filter.categoryId = req.query.categoryId;
    }

    const subcategories = await Subcategory.find(filter)
      .populate('categoryId', 'name slug')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: subcategories.length,
      data: subcategories
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get subcategory by ID or slug
exports.getSubcategory = async (req, res) => {
  try {
    let subcategory;
    
    // Check if the parameter is a valid ObjectId
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      subcategory = await Subcategory.findById(req.params.id)
        .populate('categoryId', 'name slug');
    } 
    
    // If not an ObjectId, search by slug
    if (!subcategory) {
      subcategory = await Subcategory.findOne({ slug: req.params.id })
        .populate('categoryId', 'name slug');
    }

    if (!subcategory) {
      return res.status(404).json({ 
        success: false,
        message: "Subcategory not found" 
      });
    }

    res.status(200).json({
      success: true,
      data: subcategory
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Update subcategory
exports.updateSubcategory = async (req, res) => {
  try {
    const { name, description, categoryId } = req.body;

    // Check if category exists if being updated
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(400).json({ 
          success: false,
          message: "Category not found" 
        });
      }
    }

    const updatedData = { 
      ...req.body,
      // Ensure slug gets updated if name changes
      ...(name && { $set: { name } }) 
    };

    const subcategory = await Subcategory.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true, runValidators: true }
    );

    if (!subcategory) {
      return res.status(404).json({ 
        success: false,
        message: "Subcategory not found" 
      });
    }

    res.status(200).json({
      success: true,
      message: "Subcategory updated successfully",
      data: subcategory
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Delete subcategory
exports.deleteSubcategory = async (req, res) => {
  try {
    const subcategory = await Subcategory.findByIdAndDelete(req.params.id);
    
    if (!subcategory) {
      return res.status(404).json({ 
        success: false,
        message: "Subcategory not found" 
      });
    }

    res.status(200).json({
      success: true,
      message: "Subcategory deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get subcategories by category ID
exports.getSubcategoriesByCategory = async (req, res) => {
  try {
    const  categoryId  = req.params.id;

    // Vérifier que l'ID de catégorie est fourni
    if (!categoryId) {
      return res.status(400).json({
        success: false,
        message: "Category ID is required"
      });
    }

    // Vérifier que la catégorie existe
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    // Récupérer les sous-catégories pour cette catégorie
    const subcategories = await Subcategory.find({ categoryId })
      .populate('categoryId', 'name slug')
      .sort({ name: 1 }); // Tri par nom par défaut

    res.status(200).json({
      success: true,
      count: subcategories.length,
      data: subcategories
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};