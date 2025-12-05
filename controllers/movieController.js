const Movie = require("../models/movieModel");

// CREATE Movie
async function addMovie(req, res) {
    try {
        const { title, genre, rating, description } = req.body;

        const movie = await Movie.create({
            title,
            genre,
            rating,
            description,
            createdBy: req.headers.email
        });

        res.status(201).json({
            message: "Movie added successfully",
            movie
        });
    } catch (err) {
        res.status(500).json({ message: "Error adding movie" });
    }
}

// GET ALL movies
async function getAllMovies(req, res) {
    const movies = await Movie.find({ createdBy: req.headers.email });
    res.json(movies);
}

// GET ONE movie
async function getOneMovie(req, res) {
    const movie = await Movie.findOne({
        _id: req.params.id,
        createdBy: req.headers.email
    });

    if (!movie) return res.status(404).json({ message: "Movie not found" });

    res.json(movie);
}

// UPDATE movie
async function updateMovie(req, res) {
    const updated = await Movie.findOneAndUpdate(
        { _id: req.params.id, createdBy: req.headers.email },
        req.body,
        { new: true }
    );

    res.json(updated);
}

// DELETE movie
async function deleteMovie(req, res) {
    await Movie.findOneAndDelete({
        _id: req.params.id,
        createdBy: req.headers.email
    });

    res.json({ message: "Movie deleted" });
}

module.exports = {
    addMovie,
    getAllMovies,
    getOneMovie,
    updateMovie,
    deleteMovie
};
