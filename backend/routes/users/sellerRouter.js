const express = require('express');
const router = express.Router();
const sellerController = require('../../controllers/sellerController');

// Route to create a seller profile
router.post('/create', sellerController.createSeller);

// Route to get seller details by ID
router.get('/:id', sellerController.getSellerById);

// Route to update seller profile
router.put('/:id', sellerController.updateSeller);

// Route to delete seller profile
router.delete('/:id', sellerController.deleteSeller);

// Route to get all sellers
router.get('/', sellerController.getAllSellers);

module.exports = router;
