const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// GET todas las pelis
router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies);
    } catch (err) {
        return res.status(500).json(err);
    }
});

// GET por ID
router.get('/id/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const movie = await Movie.findById(id);
        if (movie) {
            return res.status(200).json(movie);
        } else {
            return res.status(404).json('No movie found by this id');
        }
    } catch (err) {
        return res.status(500).json(err);
    }
});

// GET por titulo
router.get('/title/:title', async (req, res) => {
    const { title } = req.params;
    try {
        const movieByTitle = await Movie.find({ title });
        return res.status(200).json(movieByTitle);
    } catch (err) {
        return res.status(500).json(err);
    }
});

// GET por genero
router.get('/genre/:genre', async (req, res) => {
    const { genre } = req.params;
    try {
        const movieByGenre = await Movie.find({ genre });
        return res.status(200).json(movieByGenre);
    } catch (err) {
        return res.status(500).json(err);
    }
});

// GET peliculas desde un año
router.get('/year/:year', async (req, res) => {
    const { year } = req.params;
    try {
        const movieByYear = await Movie.find({ year: { $gt: year } });
        return res.status(200).json(movieByYear);
    } catch (err) {
        return res.status(500).json(err);
    }
});

// POST crear pelicula
router.post('/', async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        const movieCreated = await newMovie.save();
        return res.status(201).json(movieCreated);
    } catch (err) {
        return res.status(500).json(err);
    }
});

// PUT modificar pelicula
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const movieUpdated = await Movie.findByIdAndUpdate(id, req.body, { new: true });
        if (movieUpdated) {
            return res.status(200).json(movieUpdated);
        } else {
            return res.status(404).json('Movie not found');
        }
    } catch (err) {
        return res.status(500).json(err);
    }
});

// DELETE eliminar pelicula
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const movieDeleted = await Movie.findByIdAndDelete(id);
        if (movieDeleted) {
            return res.status(200).json(movieDeleted);
        } else {
            return res.status(404).json('Movie not found');
        }
    } catch (err) {
        return res.status(500).json(err);
    }
});

module.exports = router;
