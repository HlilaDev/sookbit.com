const express = require('express');
const router = express.Router();
const offerController = require('../../controllers/offerController');

// Route to create a new offer
router.post('/create', offerController.createOffer);

// Route to get all offers
router.get('/', offerController.getOffers);

// Route to get an offer by ID
router.get('/:id', offerController.getOfferById);

// Route to update an offer by ID
router.put('/:id', offerController.updateOffer);

// Route to delete an offer by ID
router.delete('/:id', offerController.deleteOffer);

module.exports = router;
