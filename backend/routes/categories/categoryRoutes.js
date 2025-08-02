const express = require('express');
const router = express.Router();
const categoryController = require('../../controllers/categoryController');
const checkRole = require('../../middleware/checkRole');  // Import the role checking middleware


// Route to create a category (only accessible by admins or moderators) // , checkRole(['admin', 'moderator'])
router.post('/create', categoryController.createCategory); // POST /api/categories/create

// Route to get all categories (accessible to all users)
router.get('/', categoryController.getCategories); // GET /api/categories

// Route to get a category by ID (accessible to all users)
router.get('/:id', categoryController.getCategoryById); // GET /api/categories/:id

// Route to update a category (only accessible by admins)
router.put('/:id', categoryController.updateCategory); // PUT /api/categories/:id

// Route to delete a category (only accessible by admins)
router.delete('/:id', categoryController.deleteCategory); 

// router.delete('/:id', checkRole(['admin']), categoryController.deleteCategory); // DELETE /api/categories/:id

module.exports = router;
