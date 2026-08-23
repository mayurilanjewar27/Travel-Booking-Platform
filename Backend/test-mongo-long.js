const mongoose = require("mongoose");
require("dotenv").config();

console.log("Testing MongoDB connection with longer timeout...");
console.log("Connection string:", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 30000,  // 30 seconds
    socketTimeoutMS: 45000,
  })
  .then(() => {
    console.log("✓ MongoDB connected successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("✗ MongoDB connection failed:", error.message);
    process.exit(1);
  });
