const express = require('express');
const router = express.Router();
const subcategoryController = require('../../controllers/subcategoryController');

// Define the routes for subcategories
router.post('/create', subcategoryController.createSubcategory); // POST /api/subcategories/create
router.get('/', subcategoryController.getSubcategories); // GET /api/subcategories
router.get('/:id', subcategoryController.getSubcategory); // GET /api/subcategories/:id
router.put('/:id', subcategoryController.updateSubcategory); // PUT /api/subcategories/:id
router.delete('/:id', subcategoryController.deleteSubcategory); // DELETE /api/subcategories/:id
router.get('/category/:id', subcategoryController.getSubcategoriesByCategory); // GET /api/subcategories/category/:id



module.exports = router;
