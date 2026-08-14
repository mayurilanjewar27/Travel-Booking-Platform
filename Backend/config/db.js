const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✓ MongoDB Connected Successfully");
  } catch (error) {
    console.error("⚠ MongoDB Connection Failed:", error.message);
    console.log("⚠ Running in offline mode. Database operations will not work until MongoDB is running.");
    console.log("\n📍 To fix this:");
    console.log("   1. Download MongoDB Community Edition: https://www.mongodb.com/try/download/community");
    console.log("   2. Install and start the MongoDB service");
    console.log("   3. Restart this server\n");
  }
};

module.exports = connectDB;