// Load environment variables from .env.
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 8080;

// Serve the website files from the public folder.
app.use(express.static("public"));

// Define the movie document structure.
const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  watched: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
});

const Movie = mongoose.model("Movie", movieSchema);

// Connect to MongoDB and report connection errors.
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB connection error:", error));

// Start the web server.
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});