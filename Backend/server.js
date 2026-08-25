require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
  });

app.get("/", (req, res) => {
  res.send("Travel Booking Backend is Running!");
});

app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});