const express = require('express');

const movieController = require('../controllers/movie');
const { verify, verifyAdmin } = require("../auth");

const router = express.Router();

router.post("/addMovies", verify, verifyAdmin, movieController.AddMovie);
router.get("/getMovies", movieController.getAllMovies);
router.get("/getMovies/:id", movieController.getSpecificMovie);




module.exports = router;