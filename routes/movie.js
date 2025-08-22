const express = require("express");
const movieController = require("../controllers/movie");
const router = express.Router()

const auth = require('../auth');     
const { verify, verifyAdmin } = auth; 


router.post("/addMovie", verify, movieController.addMovie); 

router.get("/getMovies", verify, movieController.getMovies); 

router.get("/getMovie/:movieId", verify, movieController.getMovie);

router.patch("/updateMovie/:movieId", verify, verifyAdmin, movieController.updateMovie);

router.delete("/deleteMovie/:movieId", verify, verifyAdmin, movieController.deleteMovie);

router.patch("/addComment/:movieId", verify, movieController.addComment);

router.get("/getComments/:movieId", verify, movieController.getComments);


module.exports = router;	