// backend/services/upload.service.js
const AWS = require('aws-sdk');
const cloudinary = require('cloudinary').v2;

// Configure Backblaze B2
const s3 = new AWS.S3({
  endpoint: 'https://s3.your-backblaze-region.backblazeb2.com',
  region: 'your-region',
  credentials: {
    accessKeyId: process.env.B2_APPLICATION_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY
  }
});

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

exports.uploadToB2 = async (file) => {
  const params = {
    Bucket: 'your-bucket-name',
    Key: `subcategories/${Date.now()}-${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype
  };

  const b2Response = await s3.upload(params).promise();
  
  // Optional: Also store in Cloudinary for transformations
  const cloudinaryResponse = await cloudinary.uploader.upload(b2Response.Location, {
    folder: 'subcategories'
  });

  return {
    b2Url: b2Response.Location,
    cloudinaryUrl: cloudinaryResponse.secure_url,
    publicId: cloudinaryResponse.public_id
  };
};