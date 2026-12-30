
const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Property description is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Property price is required"],
      min: 1,
    },

    propertyType: {
      type: String,
      required: true,
      enum: ["Apartment", "House", "Villa", "Plot", "Commercial"],
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    bedrooms: {
      type: Number,
      required: true,
      min: 0,
    },

    bathrooms: {
      type: Number,
      required: true,
      min: 0,
    },

    area: {
      type: Number,
      required: true,
      min: 1,
    },

    amenities: {
      type: [String],
      default: [],
    },

    images: {
      type: [String],
      default: [],
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Database indexes for faster property searches
propertySchema.index({ city: 1 });
propertySchema.index({ propertyType: 1 });
propertySchema.index({ price: 1 });
propertySchema.index({ city: 1, propertyType: 1, price: 1 });

// Create Property model
const Property = mongoose.model("Property", propertySchema);

module.exports = Property;
