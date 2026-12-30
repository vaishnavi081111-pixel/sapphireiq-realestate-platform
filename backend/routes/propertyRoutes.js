
const express = require("express");
const router = express.Router();

const {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  uploadPropertyImages,
} = require("../controllers/propertyController");

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Public routes
router.get("/", getProperties);

// Protected image upload route
router.post(
  "/upload-images",
  protect,
  upload.array("images", 4),
  uploadPropertyImages
);

// Protected property routes
router.post("/", protect, createProperty);
router.put("/:id", protect, updateProperty);
router.delete("/:id", protect, deleteProperty);

// Get single property
router.get("/:id", getPropertyById);

module.exports = router;
