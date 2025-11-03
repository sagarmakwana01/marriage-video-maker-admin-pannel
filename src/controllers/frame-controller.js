const prisma = require('../../prisma/index'); // Ensure you have Prisma setup
const { setFlash } = require('../utils/flash');
const fs = require('fs');
const path = require('path');


// Handle multiple image upload and save each as a separate DB row
exports.createWeddingFrames = async (req, res) => {
    try {

        if (!req.files || req.files.length === 0) {
            setFlash(res, 'error', 'No files uploaded');
        }

        // Insert each image as a separate row in the 
        // database
        const wedding_frame = await Promise.all(
            req.files.map(async (file) => {
                return prisma.wedding_frames.create({
                    data: {
                        weddingFrameImage: file.filename,
                    }
                });
            })
        );
        setFlash(res, 'success', 'Frames created successfully');
        res.status(200).json({ success: true, message: 'Frames created successfully' });
    } catch (error) {
        console.error(error);
        req.app.get('logger')?.error('Internal server error', error);
        setFlash(res, 'error', 'Internal Server Error');
        res.redirect('/');
    }
};

exports.wedding_frame_table = async (req, res) => {
    try {
        // Fetch all frames from the database
        const frames = await prisma.wedding_frames.findMany({
            orderBy: {
                createdAt: 'desc', // Replace 'createdAt' with the field you want to sort by
            },
        });

        // Render the EJS page with the fetched frame data
        res.render('pages/wedding-frame-table', { frames, title: "Wedding Frame table", page: "Wedding Frame table", requiredJs: false, currentPath: req.path });
    } catch (error) {
        console.error('Error fetching frames:', error);
        req.app.get('logger')?.error('Error fetching frames:', error);
        res.status(500).send('Internal Server Error');
    }

};

exports.deleteFrame = async (req, res) => {
    const frameId = parseInt(req.params.id);

    try {
        // Find the frame to get the image path
        const frame = await prisma.wedding_frames.findUnique({
            where: { id: frameId },
        });

        if (!frame) {
            req.app.get('logger')?.error('Frame not found');
            return res.status(404).json({ success: false, message: 'Frame not found' });
        }


        // Delete the image from the uploads folder
        const imagePath = path.join(__dirname, '../../public/wedding-frames', frame.weddingFrameImage);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        // Delete the frame from the database
        await prisma.wedding_frames.delete({
            where: { id: frameId },
        });

        res.json({ success: true, message: 'Frame deleted successfully' });
    } catch (error) {
        console.error('Error deleting frame:', error);
        req.app.get('logger')?.error('Error deleting frames:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};
// delete-multiple-frames
exports.delete_multiple_frames = async (req, res) => {
    try {
        const { ids } = req.body; // Array of frame IDs
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ success: false, message: 'No IDs provided' });
        }

        // Fetch frames to get image filenames
        const frames = await prisma.wedding_frames.findMany({
            where: { id: { in: ids } },
            select: { weddingFrameImage: true }, // Assuming 'image' is the field storing the image filename
        });

        // Construct full paths for each image
        const imagePaths = frames.map(frame =>
            path.join(__dirname, '../../public/wedding-frames', frame.weddingFrameImage)
        );

        // Delete image files
        imagePaths.forEach(imagePath => {
            fs.unlink(imagePath, err => {
                if (err) {
                    console.error(`Failed to delete ${imagePath}:`, err);
                }
            });
        });

        // Delete frames from database
        await prisma.wedding_frames.deleteMany({
            where: { id: { in: ids } },
        });

        res.json({ success: true, message: 'Frames deleted successfully' });
    } catch (error) {
        console.error('Error deleting frames and images:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

// wedding frame api
exports.getWeddingFramesApi = async (req, res) => {
    try {
        const frames = await prisma.wedding_frames.findMany({
            select: {
                id: true,
                weddingFrameImage: true,
                createdAt: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json({ success: true, data: frames });
    } catch (error) {
        console.error('Error fetching frames:', error);
        req.app.get('logger')?.error('Error fetching frames:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
 
// wedding sticker controller start
exports.createWeddingSticker = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
   
            setFlash(res, 'error', 'No files uploaded');
        }

        // Insert each image as a separate row in the database
        const stickers = await Promise.all(
            req.files.map(async (file) => {
                return prisma.wedding_sticker.create({
                    data: {
                        weddingStickerImage: file.filename,
                    }
                    
                });
            })
        );
        setFlash(res, 'success', 'Sticker created successfully');
        res.status(200).json({ success: true, message: 'Sticker created successfully' });
    } catch (error) {
        console.error(error);
        req.app.get('logger')?.error('Error internal server error:', error);
        setFlash(res, 'error', 'Internal Server Error');
        res.redirect('/');
    }
};

exports.weddingStickerTable = async (req, res) => {
    try {
        // Fetch all frames from the database
        const stickers = await prisma.wedding_sticker.findMany({
            orderBy: {
                createdAt: 'desc', // Replace 'createdAt' with the field you want to sort by
            },
        });

        // Render the EJS page with the fetched frame data
        res.render('pages/stickerTable', { stickers, title: "Wedding Sticker Table", page: "sticker_table", requiredJs: false, currentPath: req.path });
    } catch (error) {
        console.error('Error fetching sticker:', error);
        req.app.get('logger')?.error('Error fetching sticker', error);
        res.status(500).send('Internal Server Error');
    }
};


exports.deleteSticker = async (req, res) => {
    const stickerId = parseInt(req.params.id);

    try {
        // Find the frame to get the image path
        const sticker = await prisma.wedding_sticker.findUnique({
            where: { id: stickerId },
        });

        if (!sticker) {
            req.app.get('logger')?.error('Error sticker not found');
            return res.status(404).json({ success: false, message: 'sticker not found' });
        }

        // Delete the image from the uploads folder
        const imagePath = path.join(__dirname, '../../public/wedding-stickers', sticker.weddingStickerImage);
        console.log('Attempting to delete:', imagePath); // Debugging log

        if (fs.existsSync(imagePath)) {
            fs.unlink(imagePath, (err) => {
                if (err) {
                    console.error('Error deleting file:', err);
                    return res.status(500).json({ success: false, message: 'Error deleting file' });
                }
                console.log('File deleted successfully:', imagePath);
            });
        } else {
            console.warn('File not found, skipping delete:', imagePath);
        }
 
        

        // Delete the frame from the database
        await prisma.wedding_sticker.delete({
            where: { id: stickerId },
        });

        res.json({ success: true, message: 'sticker deleted successfully' });
    } catch (error) {
        console.error('Error deleting sticker:', error);
        req.app.get('logger')?.error('Error deleting sticker error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

exports.getStickerApi = async (req, res) => {
    try {
        const stickers = await prisma.wedding_sticker.findMany({
            select: {
                id: true,
                weddingStickerImage: true,
                createdAt: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json({ success: true, data: stickers });
    } catch (error) {
        console.error('Error fetching sticker:', error);
        req.app.get('logger')?.error('Error fetching sticker:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.delete_multiple_sticker = async (req, res) => {
    try {
        const { ids } = req.body; // Array of frame IDs
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ success: false, message: 'No IDs provided' });
        }

        // Fetch frames to get image filenames
        const stickers = await prisma.wedding_sticker.findMany({
            where: { id: { in: ids } },
            select: { weddingStickerImage: true }, // Assuming 'image' is the field storing the image filename
        });

        // Construct full paths for each image
        const imagePaths = stickers.map(sticker =>
            path.join(__dirname, '../../public/wedding-stickers', sticker.weddingStickerImage)
        );

        // Delete image files
        imagePaths.forEach(imagePath => {
            fs.unlink(imagePath, err => {
                if (err) {
                    console.error(`Failed to delete ${imagePath}:`, err);
                }
            });
        });

        // Delete frames from database
        await prisma.wedding_sticker.deleteMany({
            where: { id: { in: ids } },
        });

        res.json({ success: true, message: 'sticker deleted successfully' });
    } catch (error) {
        console.error('Error deleting sticker and images:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};


// wedding gif controller start

exports.createWeddingGif = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            setFlash(res, 'error', 'No files uploaded');
        }

        // Insert each image as a separate row in the database
        const gif = await Promise.all(
            req.files.map(async (file) => {
                return prisma.wedding_gif.create({
                    data: {
                        weddingGif: file.filename,

                    }
                });
            })
        );
        setFlash(res, 'success', 'Gif created successfully');
        res.status(200).json({ success: true, message: 'Gif created successfully' });
    } catch (error) {
        console.error(error);
        req.app.get('logger')?.error('Error internal server error:', error);
        setFlash(res, 'error', 'Internal Server Error');
        res.redirect('/');
    }
};

exports.weddingGifTable = async (req, res) => {
    try {
        // Fetch all frames from the database
        const gif = await prisma.wedding_gif.findMany({
            orderBy: {
                createdAt: 'desc', // Replace 'createdAt' with the field you want to sort by
            },
        });

        // Render the EJS page with the fetched frame data
        res.render('pages/gifTable', { gif, title: "Wedding Gif Table", page: "WeddingGifTable", requiredJs: false, currentPath: req.path });
    } catch (error) {
        console.error('Error fetching Gif:', error);
        req.app.get('logger')?.error('Error fetching Gif', error);
        res.status(500).send('Internal Server Error');
    }
};

exports.deleteGif = async (req, res) => {
    const gifId = parseInt(req.params.id);

    try {

        const gif = await prisma.wedding_gif.findUnique({
            where: { id: gifId },
        });

        if (!gif) {
            req.app.get('logger')?.error('Error gif not found');
            return res.status(404).json({ success: false, message: 'gif not found' });
        }
 
        // Delete the image from the uploads folder
        const imagePath = path.join(__dirname, '../../public/wedding-gif', gif.weddingGif);
        console.log('Attempting to delete:', imagePath); // Debugging log

        if (fs.existsSync(imagePath)) {
            fs.unlink(imagePath, (err) => {
                if (err) {
                    console.error('Error deleting file:', err);
                    return res.status(500).json({ success: false, message: 'Error deleting file' });
                }
                console.log('File deleted successfully:', imagePath);
            });
        } else {
            console.warn('File not found, skipping delete:', imagePath);
        }


        // Delete the frame from the database
        await prisma.wedding_gif.delete({
            where: { id: gifId },
        });

        res.json({ success: true, message: 'gif deleted successfully' });
    } catch (error) {
        console.error('Error deleting gif:', error);
        req.app.get('logger')?.error('Error deleting gif error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

exports.getGifApi = async (req, res) => {
    try {

        const gifs = await prisma.wedding_gif.findMany({

            select: {
                id: true,
                weddingGif: true,
                createdAt: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json({ success: true, data: gifs });
    } catch (error) {
        console.error('Error fetching gif:', error);
        req.app.get('logger')?.error('Error fetching gif:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.delete_multiple_gif = async (req, res) => {
    try {
        const { ids } = req.body; // Array of frame IDs
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ success: false, message: 'No IDs provided' });
        }

        // Fetch gif to get image filenames
        const gifs = await prisma.wedding_gif.findMany({
            where: { id: { in: ids } },
            select: { weddingGif: true }, // Assuming 'image' is the field storing the image filename
        });

        // Construct full paths for each image
        const imagePaths = gifs.map(gif =>
            path.join(__dirname, '../../public/wedding-gif', gif.weddingGif)
        );

        // Delete image files
        imagePaths.forEach(imagePath => {
            fs.unlink(imagePath, err => {
                if (err) {
                    console.error(`Failed to delete ${imagePath}:`, err);
                }
            });
        });

        // Delete frames from database
        await prisma.wedding_gif.deleteMany({
            where: { id: { in: ids } },
        });

        res.json({ success: true, message: 'Gif deleted successfully' });
    } catch (error) {
        console.error('Error deleting Gif and images:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

// Marriage wishes Quotes controller start
exports.createWishesQuotes = async (req, res) => {
    try {
        const { category, message } = req.body;

        // Validate input
        if (!category || !message) {
            return res.status(400).json({
                success: false,
                message: 'Both category and message are required.',
            });
        }

        // Insert the new wish quote into the database
        const wishQuote = await prisma.wedding_wishes_quotes.create({
            data: {
                category:category,
                message:message,
            },
        });
        // console.log(wishQuote)
        setFlash(res, 'success', 'Wish quote created successfully');
        res.status(200).json({
            success: true,
            message: 'Wish quote created successfully',
            data: wishQuote,

        });
    } catch (error) {
        console.error(error);
        req.app.get('logger')?.error('Internal server error', error);
        setFlash(res, 'error', 'Internal Server Error');
        res.redirect('/');
    }
};

exports.weddingWishesQuotesTable = async (req, res) => {
  try {
    const wishesQuotes = await prisma.wedding_wishes_quotes.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

        // Render the EJS page with the fetched frame data
        res.render('pages/wishesQuotesTable', { wishesQuotes, title: "Wishes Quotes Table", page: "wishesQuotesTable", requiredJs: false, currentPath: req.path });
    } catch (error) {
        console.error('Error fetching Gif:', error);
        req.app.get('logger')?.error('Error fetching Gif', error);
        res.status(500).send('Internal Server Error');
    }
};

exports.deleteWishesQuotes = async (req, res) => {
    const quotesId = parseInt(req.params.id);

    try {

        const wishes_quotes = await prisma.wedding_wishes_quotes.findUnique({
            where: { id: quotesId },
        });

        if (!wishes_quotes) {
            req.app.get('logger')?.error('Error wishes quotes not found');
            return res.status(404).json({ success: false, message: 'wishes quotes not found' });
        }

        // Delete the frame from the database
        await prisma.wedding_wishes_quotes.delete({
            where: { id: quotesId },
        });

        res.json({ success: true, message: 'Wishes Quotes deleted successfully' });
    } catch (error) {
        console.error('Error deleting wishes quotes:', error);
        req.app.get('logger')?.error('Error deleting wishes quotes error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

exports.delete_multiple_quotes = async (req, res) => {
    try {
        const { ids } = req.body; // Array of frame IDs
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ success: false, message: 'No IDs provided' });
        }

        // Fetch gif to get image filenames
        const wedding_quotes = await prisma.wedding_wishes_quotes.findMany({
            where: { id: { in: ids } },
        });

       
       if (!wedding_quotes) {
            req.app.get('logger')?.error('Error wishes quotes not found');
            return res.status(404).json({ success: false, message: 'wishes quotes not found' });
        }
    

        // Delete frames from database
        await prisma.wedding_wishes_quotes.deleteMany({
            where: { id: { in: ids } },
        });

        res.json({ success: true, message: 'Wedding Quotes deleted successfully' });
    } catch (error) {
        console.error('Error deleting Wedding Quotes and images:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};


exports.getWishesQuotesApi = async (req, res) => {
    try {
        const { category, message } = req.query;

        const filters = {};

        if (category) filters.category = category; // Filter by category

        const quotes = await prisma.wedding_wishes_quotes.findMany({
            where: filters,
            select: {
                id: true,
                category: true,
                message: true,
                createdAt: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json({ success: true, data: quotes });
    } catch (error) {
        console.error('Error fetching quotes:', error);
        req.app.get('logger')?.error('Error fetching quotes:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// count all frames sticker and quotes
exports.dashboard = async (req, res) => {
    try {
    
        const weddingFrameCount = await prisma.wedding_frames.count();
        const weddingStickerCount = await prisma.wedding_sticker.count();
        const weddingGifCount = await prisma.wedding_gif.count();
        const weddingWishQuotesCount = await prisma.wedding_wishes_quotes.count();
     
        //   res.json({ userCount });
        res.render("pages/home", {
            weddingFrameCount,
            weddingStickerCount,
            weddingGifCount,
            weddingWishQuotesCount,
             title: 'Dashboard', page: 'Dashboard', requiredJs: false, currentPath: req.path
        });

    } catch (error) {
        console.error('Error fetching user count:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


// SELECT * FROM User;
// mysql -u root -p babyframe < /opt/bitnami/apache/htdocs/babyframe_database_backup.sql




// 3133


