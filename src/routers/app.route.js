const frameController = require('../controllers/frame-controller.js');
const express = require('express');
const upload = require('../libs/multer');
const { getFlash } = require('../utils/flash');
const userController = require('../../src/controllers/userController');
const auth = require('../../middleware/auth.js');
const protected = require('../../middleware/protected.js');
const router = express.Router();


//User routes start
router.get('/nameadd', (req, res) => {
    const id = req?.query?.code
    if (!id) {
      return res.redirect('/login')
    }
    const decode = jwt.verify(id, process.env.CRYPTO_SEC_KET);
    if (!decode) {
      return res.redirect('/login')
    }
    res.render('nameedit.ejs', { user: decode })
  })

  router.get('/user_table',protected,userController.getUserTable);
  router.get('/login',auth, userController.getLogin);
  router.get('/signup',auth, userController.getSignup);
  router.get('/verify-email/:token', userController.getEmailverify);
  router.get('/change-password',userController.getChangePass);
  router.post('/logout', protected, userController.postLogout);
  router.post('/signup',auth, userController.postSignup);
  router.post('/login',auth, userController.postLogin);
  router.post("/change",userController.postChangePass)
//  User routes end


// router.get('/', protected,(req, res) => {
//   const errorMessage = getFlash(req, res);
//   res.render('pages/home', { title: 'Dashboard', page: 'Dashboard',requiredJs:true, message: errorMessage,currentPath: req.path });
// });
router.get('/',protected,frameController.dashboard);
// Wedding Frame routes start
router.get('/wedding-frame', protected,(req, res) => {
  const errorMessage = getFlash(req, res);
  res.render('pages/createWeddingFrames', { title: 'Add Wedding Frame', page: 'createWeddingFrames',requiredJs:true, message: errorMessage,currentPath: req.path });
});
router.post('/wedding-frame',upload.array('weddingFrameImage'), frameController.createWeddingFrames);
router.get('/wedding-frame-table',protected,frameController.wedding_frame_table);


router.delete('/delete/:id', frameController.deleteFrame);
router.delete('/delete-multiple-frames', frameController.delete_multiple_frames);
// Wedding Frame routes end

router.get('/wedding-sticker', protected,(req, res) => {
  const errorMessage = getFlash(req, res);
  res.render('pages/createWeddingSticker', { title: 'Add Wedding Sticker', page: 'createWeddingSticker',requiredJs:true, message: errorMessage,currentPath: req.path });
});
router.post('/wedding-sticker',upload.array('weddingStickerImage'), frameController.createWeddingSticker);
router.get('/wedding-sticker-table',protected,frameController.weddingStickerTable);
router.delete('/delete_sticker/:id', frameController.deleteSticker);
router.delete('/delete-multiple-sticker', frameController.delete_multiple_sticker);

// wedding gis 
router.get('/gif', protected,(req, res) => {
  const errorMessage = getFlash(req, res);
  res.render('pages/createWeddingGif', { title: 'Add Wedding Gif', page:'createWeddingGif', requiredJs:true, message: errorMessage,currentPath: req.path });
});
router.post('/gif',upload.array('weddingGif'), frameController.createWeddingGif);
router.get('/gif-table',protected,frameController.weddingGifTable);
router.delete('/delete-gif/:id', frameController.deleteGif);
router.delete('/delete-multiple-gif', frameController.delete_multiple_gif);


// Marriage Wishes Quotes
router.get('/wishes-quotes', protected,(req, res) => {
  const errorMessage = getFlash(req, res);
  res.render('pages/createWishesQuotes', { title: 'Add Wishes Quotes', page:'createWishesQuotes', requiredJs:false, message: errorMessage,currentPath: req.path });
});
router.post('/wishes-quotes',upload.none(),frameController.createWishesQuotes);
router.get('/wishes-quotes-table',protected,frameController.weddingWishesQuotesTable);
router.delete('/delete-wishes-quotes/:id', frameController.deleteWishesQuotes);
router.delete('/delete-multiple-quotes', frameController.delete_multiple_quotes);

// // Marriage video create
// router.get('/wedding-video', protected,(req, res) => {
//   const errorMessage = getFlash(req, res);
//   res.render('pages/createVideo', { title: 'Create Video', page:'createVideo', requiredJs:true, message: errorMessage,currentPath: req.path });
// });
// router.post('/wedding-video',upload.array('videoImage'),frameController.generateVideo);

module.exports = router;

 