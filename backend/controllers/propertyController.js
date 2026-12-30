
const Property = require("../models/Property");
const { toFile } = require("@imagekit/nodejs");
const imagekit = require("../config/imagekit");
// @desc    Create a new property
// @route   POST /api/properties
// @access  Private
const createProperty = async (req, res, next) => {
  try {
    const {
      title,
      description,
      price,
      propertyType,
      address,
      city,
      state,
      bedrooms,
      bathrooms,
      area,
      amenities,
      images,
    } = req.body;

    const property = await Property.create({
      title,
      description,
      price,
      propertyType,
      address,
      city,
      state,
      bedrooms,
      bathrooms,
      area,
      amenities,
      images,
      owner: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Property created successfully",
      property,
    });
  } catch (error) {
    next(error);
  }
};


// @desc    Get all properties with search filters
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res, next) => {
  try {
    const {
      city,
      propertyType,
      minPrice,
      maxPrice,
      bedrooms,
    } = req.query;
          if (
      (minPrice !== undefined &&
        (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) ||
      (maxPrice !== undefined &&
        (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)) ||
      (minPrice !== undefined &&
        maxPrice !== undefined &&
        Number(minPrice) > Number(maxPrice)) ||
      (bedrooms !== undefined &&
        (!Number.isInteger(Number(bedrooms)) || Number(bedrooms) < 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid search filter values",
      });
    }

    const filter = {
      isAvailable: true,
    };

    if (city) {
      filter.city = {
        $regex: city,
        $options: "i",
      };
    }

    if (propertyType) {
      filter.propertyType = propertyType;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};

      if (minPrice !== undefined) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice !== undefined) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    if (bedrooms !== undefined) {
      filter.bedrooms = Number(bedrooms);
    }

    const properties = await Property.find(filter)
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};


// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate("owner", "name email");

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.status(200).json({
      success: true,
      property,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a property
// @route   PUT /api/properties/:id
// @access  Private
const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const isOwner = property.owner.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this property",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "price",
      "propertyType",
      "address",
      "city",
      "state",
      "bedrooms",
      "bathrooms",
      "area",
      "amenities",
      "images",
      "isAvailable",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        property[field] = req.body[field];
      }
    });

    const updatedProperty = await property.save();

    res.status(200).json({
      success: true,
      message: "Property updated successfully",
      property: updatedProperty,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a property
// @route   DELETE /api/properties/:id
// @access  Private
const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const isOwner = property.owner.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this property",
      });
    }

    await property.deleteOne();

    res.status(200).json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const uploadPropertyImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one image",
      });
    }

    const uploadedImages = await Promise.all(
      req.files.map(async (file) => {
        const uploaded = await imagekit.files.upload({
          file: await toFile(file.buffer, file.originalname),
          fileName: `${Date.now()}-${file.originalname}`,
          folder: "/properties",
        });

        return uploaded.url;
      })
    );

    res.status(200).json({
      success: true,
      message: "Property images uploaded successfully",
      images: uploadedImages,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  uploadPropertyImages,
};