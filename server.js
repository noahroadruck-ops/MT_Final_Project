// Load environment variables from .env.
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 8080;

// Serve the website files from the public folder.
app.use(express.static("public"));
app.use(express.json());

// Define the movie document structure.
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  genre: { type: String, required: true, trim: true },
  watched: { type: Boolean, default: false },
  rating: { type: Number, default: 0, min: 0, max: 5 },
});

const Movie = mongoose.model("Movie", movieSchema);

// Return all saved movies.
app.get("/api/movies", async (req, res) => {
  try {
    const movies = await Movie.find().sort({ _id: -1 });
    res.json(movies);
  } catch (error) {
    console.error("Could not load movies:", error);
    res.status(500).json({ message: "Could not load movies." });
  }
});

// Save a new movie.
app.post("/api/movies", async (req, res) => {
  const { title, genre } = req.body || {};
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof genre !== "string" ||
    !genre.trim()
  ) {
    return res.status(400).json({ message: "Title and genre are required." });
  }

  try {
    const movie = await Movie.create({ title, genre });
    res.status(201).json(movie);
  } catch (error) {
    console.error("Could not save movie:", error);
    res.status(500).json({ message: "Could not save movie." });
  }
});

// Update a movie's watched status or rating.
app.put("/api/movies/:id", async (req, res) => {
  const updates = {};
  const body = req.body || {};
  if (typeof body !== "object" || Array.isArray(body)) {
    return res
      .status(400)
      .json({ message: "Provide movie updates as an object." });
  }

  if ("watched" in body) {
    if (typeof body.watched !== "boolean") {
      return res.status(400).json({ message: "Watched must be true or false." });
    }
    updates.watched = body.watched;
  }

  if ("rating" in body) {
    if (!Number.isInteger(body.rating) || body.rating < 0 || body.rating > 5) {
      return res
        .status(400)
        .json({ message: "Rating must be a whole number from 0 to 5." });
    }
    updates.rating = body.rating;
  }

  if (Object.keys(updates).length === 0) {
    return res
      .status(400)
      .json({ message: "Provide a watched status or rating to update." });
  }

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid movie ID." });
  }

  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }
    res.json(movie);
  } catch (error) {
    console.error("Could not update movie:", error);
    res.status(500).json({ message: "Could not update movie." });
  }
});

// Delete a saved movie.
app.delete("/api/movies/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid movie ID." });
  }

  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }
    res.status(204).end();
  } catch (error) {
    console.error("Could not delete movie:", error);
    res.status(500).json({ message: "Could not delete movie." });
  }
});

// AI-generated: connect and listen only when this file starts the application.
if (require.main === module) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("MongoDB connection error:", error));

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = { app, Movie };