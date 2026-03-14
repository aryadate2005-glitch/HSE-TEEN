const multer = require('multer');
const { AppError } = require('./errorHandler');

// Use memory storage — we upload buffer directly to Cloudinary
const storage = multer.memoryStorage();

// File filter — only jpg and png
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
    cb(null, true);
  } else {
    cb(new AppError('Only JPG and PNG images are allowed', 400), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB per file
  },
});

// Single photo upload
const uploadSingle = upload.single('photo');

// Multiple photos upload (max 5)
const uploadMultiple = upload.array('photos', 5);

module.exports = { uploadSingle, uploadMultiple };