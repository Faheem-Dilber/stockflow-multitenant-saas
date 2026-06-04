const express = require('express');
const router = express.Router();
const upload = require('../utils/upload');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, upload.single('image'), (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image');
  }

  res.status(200).json({
    success: true,
    imageUrl: `/uploads/${req.file.filename}`,
  });
});

module.exports = router;