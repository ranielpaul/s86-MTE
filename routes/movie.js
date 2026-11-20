const express = require('express');

const movieController = require('../controllers/movie');
const { verify, verifyAdmin } = require("../auth");

const router = express.Router();

router.post("/addMovie", verify, verifyAdmin, movieController.AddMovie);
router.post("/addMovies", verify, verifyAdmin, movieController.AddMovie);
router.get("/getMovies", movieController.getAllMovies);
router.get("/getMovie/:id", movieController.getSpecificMovie);
router.get("/getMovies/:id", movieController.getSpecificMovie);

// Stretch Goals:
router.patch("/updateMovie/:id", verify, verifyAdmin, movieController.updateMovie);
router.put("/updateMovie/:id", verify, verifyAdmin, movieController.updateMovie);
router.delete("/deleteMovie/:id", verify, verifyAdmin, movieController.deleteMovie);
router.patch("/addComment/:id", verify, movieController.addComment);
router.post("/addComment/:id", verify, movieController.addComment);
router.get("/getComment/:id", movieController.getComment);
router.get("/getComments/:id", movieController.getComment);



module.exports = router;