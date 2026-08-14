const express = require("express");

const router = express.Router();

const {
  getPackages,
  getPackageById,
  createPackage,
  deletePackage,
} = require("../controllers/packageController");


// GET all packages
router.get("/", getPackages);


// GET single package
router.get("/:id", getPackageById);


// POST new package
router.post("/", createPackage);


// DELETE package
router.delete("/:id", deletePackage);


module.exports = router;