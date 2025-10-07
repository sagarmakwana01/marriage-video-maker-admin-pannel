const multer = require('multer');
const path = require('path');

// Define storage for images
const storage = multer.diskStorage({
    destination: function (req, file, cb) {

        if (file.fieldname === 'weddingFrameImage') {
            cb(null, 'public/wedding-frames'); // Store frame images in 'public/frame'
        } else if (file.fieldname === 'weddingStickerImage') {
            cb(null, 'public/wedding-stickers'); 
        }else if (file.fieldname === 'weddingGif') {
            cb(null, 'public/wedding-gif'); 
        }else if (file.fieldname === 'videoImage') {
            cb(null, 'public/videos'); 
        } else {
            cb(new Error('Invalid file type'), false);
        }
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

// File filter (optional, only allow images)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|svg/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (extname) {
        return cb(null, true);
    }
    cb(new Error('Only images are allowed!'), false);
};

// Multer setup
const upload = multer({
    storage: storage,
    fileFilter: fileFilter
});

module.exports = upload;
