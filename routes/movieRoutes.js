const express = require("express");
const { addMovie, getAllMovies, getOneMovie, updateMovie, deleteMovie } = require("../controllers/movieController");
const isLoggedIn = require("../middleware/authMiddleware");

const router = express.Router();

// CRUD Routes
router.post("/add", isLoggedIn, addMovie);
router.get("/", isLoggedIn, getAllMovies);
router.get("/:id", isLoggedIn, getOneMovie);
router.put("/:id", isLoggedIn, updateMovie);
router.delete("/:id", isLoggedIn, deleteMovie);

module.exports = router;
