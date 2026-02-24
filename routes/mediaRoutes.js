const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const Media = require("../model/Media");

// 1. Link your .env credentials to Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// 2. Configure Cloudinary Storage for Multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "media_app", 
    resource_type: "auto", // This allows both images and videos
    allowed_formats: ["jpg", "png", "mp4", "mov", "jpeg"]
  },
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 100 * 1024 * 1024 } // 100MB limit for videos
});

// 3. POST Route: Upload to Cloudinary
router.post("/uploads", upload.single("media"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file selected" });

    const newMedia = new Media({
      filename: req.file.filename,
      filepath: req.file.path, // THIS IS NOW THE HTTPS URL FROM CLOUDINARY
      filetype: req.file.mimetype,
      size: req.file.size
    });

    await newMedia.save();
    res.status(200).json({ message: "Success!", url: req.file.path });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. GET Route: Fetch from Database
router.get("/", async (req, res) => {
  try {
    const media = await Media.find().sort({ createdAt: -1 });
    res.json(media);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;