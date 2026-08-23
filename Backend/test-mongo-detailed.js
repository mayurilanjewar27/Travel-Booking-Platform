const mongoose = require("mongoose");
require("dotenv").config();

console.log("Detailed MongoDB connection test...");
console.log("Connection string:", process.env.MONGO_URI);
console.log("Node version:", process.version);

// Set up logging
mongoose.set('debug', true);

// Try to connect with more detailed options
const options = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  family: 4, // Try IPv4 first
};

console.log("\nAttempting to connect...\n");

mongoose
  .connect(process.env.MONGO_URI, options)
  .then(() => {
    console.log("\n✓ MongoDB connected successfully!");
    console.log("Connection state:", mongoose.connection.readyState);
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n✗ MongoDB connection failed");
    console.error("Error message:", error.message);
    console.error("Error code:", error.code);
    console.error("Error name:", error.name);
    if (error.reason) {
      console.error("Error reason:", error.reason);
    }
    process.exit(1);
  });

// Also log connection events
mongoose.connection.on("connecting", () => {
  console.log("Mongoose connecting to MongoDB...");
});

mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to MongoDB.");
});

mongoose.connection.on("error", (err) => {
  console.error("Mongoose connection error:", err);
});
