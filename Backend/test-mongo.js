const mongoose = require("mongoose");
require("dotenv").config();

console.log("Testing MongoDB connection...");
console.log("Connection string:", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    console.log("✓ MongoDB connected successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("✗ MongoDB connection failed:", error.message);
    console.error("Full error:", error);
    process.exit(1);
  });
