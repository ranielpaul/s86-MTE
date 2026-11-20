const Movie = require('../models/Movie');
const { errorHandler } = require('../auth');

exports.AddMovie = async (req, res) => {
  try {
    const movie = await Movie.create({
      title: req.body.title,
      director: req.body.director,
      year: req.body.year,
      description: req.body.description,
      genre: req.body.genre,
      comments: req.body.comments
    });

    return res.status(201).json(movie);
  } catch (error) {
    return errorHandler(error, req, res);
  }
}

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find()
    return res.status(200).json({ movies: movies });
  } catch (error) {
    return errorHandler(error, req, res);
  }
}

exports.getSpecificMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.status(200).json(movie);
  } catch (error) {
    return errorHandler(error, req, res);
  }
}
