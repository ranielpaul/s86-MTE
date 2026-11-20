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
// stretch goals: 2nd priority 
exports.updateMovie = async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMovie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.status(200).json({
      message: 'Movie updated successfully',
      updatedMovie
    });
  } catch (error) {
    return errorHandler(error, req, res);
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);

    if (!deletedMovie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (error) {
    return errorHandler(error, req, res);
  }
};

exports.addComment = async (req, res) => { 
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          comments: {
            userId: req.user.id,
            comment: req.body.comment
          }
        }
      },
      { new: true, runValidators: true }
    );

    if (!updatedMovie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.status(200).json({
      message: 'Comment added successfully',
      updatedMovie
    });
  } catch (error) {
    return errorHandler(error, req, res);
  }
};

exports.getComment = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.status(200).json({
      comments: movie.comments
    });
  } catch (error) {
    return errorHandler(error, req, res);
  }
};

exports.getComments = exports.getComment;
