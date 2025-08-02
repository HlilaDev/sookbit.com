const express = require('express');
const router = express.Router();
const productController = require('../../controllers/productController');

// Route to create a new product
router.post('/create', productController.createProduct);

// Route to get all products
router.get('/', productController.getProducts);

// Route to get a product by ID
router.get('/:id', productController.getProductById);

// Route to update a product by ID
router.put('/:id', productController.updateProduct);

// Route to get Products By Subcategory
router.delete('/:id', productController.deleteProduct);

// Route to delete a product by ID
router.get('/subcategory/:id', productController.getProductsBySubcategory);



module.exports = router;
