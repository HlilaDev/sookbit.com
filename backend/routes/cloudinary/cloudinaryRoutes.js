const express = require('express');
const multer = require('multer');
const { uploadImage, getOptimizedImageUrl } = require('../../utils/cloudinary');
const fs = require('fs');
const util = require('util');
const unlinkFile = util.promisify(fs.unlink);

const router = express.Router();
const upload = multer({ dest: 'tmp/' });



router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    const { userId, listingId } = req.body;
    const result = await uploadImage(req.file.path, {
      public_id: `marketplace/user_${userId}/listing_${listingId}_${Date.now()}`,
      folder: 'marketplace',
    });

    // Clean up the temporary file
    await unlinkFile(req.file.path);

    res.json({
      data: {
        imageUrl: result.secure_url,
        thumbnailUrl: getOptimizedImageUrl(result.public_id, {
          width: 300,
          crop: 'fill',
        }),
      }
    });
  } catch (error) {
    console.error('Image upload error:', error);
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

module.exports = router;