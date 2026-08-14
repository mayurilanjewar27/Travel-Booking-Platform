const Package = require("../models/Package");

// Get all packages
const getPackages = async (req, res) => {
  try {
    const packages = await Package.find();

    res.status(200).json({
      success: true,
      count: packages.length,
      packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch packages",
      error: error.message,
    });
  }
};


// Get single package
const getPackageById = async (req, res) => {
  try {
    const packageData = await Package.findById(req.params.id);

    if (!packageData) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      package: packageData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch package",
      error: error.message,
    });
  }
};


// Add package
const createPackage = async (req, res) => {
  try {
    const newPackage = await Package.create(req.body);

    res.status(201).json({
      success: true,
      message: "Package created successfully",
      package: newPackage,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create package",
      error: error.message,
    });
  }
};


// Delete package
const deletePackage = async (req, res) => {
  try {
    const packageData = await Package.findByIdAndDelete(
      req.params.id
    );

    if (!packageData) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Package deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete package",
      error: error.message,
    });
  }
};


module.exports = {
  getPackages,
  getPackageById,
  createPackage,
  deletePackage,
};