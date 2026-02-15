const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2; // use .v2

require('dotenv').config(); // make sure env is loaded

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure Cloudinary storage for Multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'uploads',
    // format: 'png',
    public_id: (req, file) => `${file.originalname.split('.')[0]}-${Date.now()}`,
  },
});


// Create Multer middleware
const cloudinaryFileUploader = multer({ storage });

module.exports = {
    cloudinaryFileUploader,
};



