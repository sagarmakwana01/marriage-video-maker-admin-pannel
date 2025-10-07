const express = require('express');
const router = express.Router();
const frameController = require('../controllers/frame-controller.js');


//get started with the api route
router.get('/wedding-frame', frameController.getWeddingFramesApi);
router.get('/wedding-sticker', frameController.getStickerApi);
router.get('/wedding-gif', frameController.getGifApi);
router.get('/wedding-wishes-quotes', frameController.getWishesQuotesApi);


module.exports = router;