const Movie = require("../models/Movie");

module.exports.addMovie = async (req, res) => {
  try {
    const { title, director, year, description, genre, userId } = req.body; 

    const newMovie = new Movie({
      title,
      director,
      year,
      description,
      genre,
      comments: [],
      userId
    });

    await newMovie.save(); 
    return res.status(201).send(newMovie); 
  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: "Internal server error" });
  }
};


module.exports.getMovies = async (req, res) => {
  try {
    
    const movies = await Movie.find();  

    if (movies.length > 0) {
      return res.status(200).send(movies);  
    } else {
      return res.status(404).send({ message: "No movies found" });  
    }

  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: "Internal server error" });
  }
};


module.exports.getMovie = async (req, res) => {
     const movieId = req.params.movieId
 
 try {
  const movie = await Movie.findById(movieId);
  if (!movie){
    return res.status(404).send({ message: "No movie found"});
  } 
  
  return res.status(200).send({movie});
  }
  catch (err) {
      console.error("Error:", err);
      return res.status(500).send({ message: "Internal server error" });
  }  
};


module.exports.updateMovie =  async (req, res) => {
    
  try {
    const movieId = req.params.movieId;
    
    const updates = req.body; 

    const updatedMovie = await Movie.findByIdAndUpdate(movieId, updates, { new: true });
    if (!updatedMovie) {
      return res.status(404).send({ message: "No movie found"})
    } else {
      return res.status(200).send(
        { message: "Movie Updated Successfully", 
          updatedMovie: updatedMovie
        });
      }
    } catch (err) {
      console.error("Error:", err);
      return res.status(500).send({ message: "Internal server error" });
   }
  };    
   

module.exports.deleteMovie = async (req, res) => {
  const movieId = req.params.movieId;

  try {
    const deletedMovie = await Movie.findByIdAndDelete(movieId); 

    if (!deletedMovie) {
      return res.status(404).send({message: "No movie found"});
    } else {
      res.status(200).send({message: "Movie deleted successfully"});

    }
  }
    catch (error){
    console.error("Error:", error);
      return res.status(500).send({ message: "Internal server error" });  
  }
}


module.exports.addComment = async (req, res) => {
  const movieId = req.params.movieId;
  const { comments } = req.body; 
  const userId = req.user.id; 

  const newComment = {
    userId,        
    comments       
  };

  try {
    
    const updatedMovie = await Movie.findByIdAndUpdate(
      movieId,
      {
        $push: {
          comments: newComment
        }
      },
      { new: true } 
    );

    if (!updatedMovie) {
      return res.status(404).send({ message: "No movie found" });
    }
    
    return res.status(200).send({
      message: "Comment added successfully",
      updatedMovie
    });

  } catch (err) {
    console.error("Error:", err);
    return res.status(500).send({ message: "Internal server error" });
  }
};


module.exports.getComments = async (req, res) => {
  const movieId = req.params.movieId; // Extract movieId from route params

  try {
    // Find the movie by its ID
    const movie = await Movie.findById(movieId).select('comments'); // Only fetch the comments field

    // If the movie does not exist, return a 404 error
    if (!movie) {
      return res.status(404).send({ message: "Movie not found" });
    }

    // Return the comments associated with the movie
    return res.status(200).send({
      comments: movie.comments
    });

  } catch (err) {
    console.error("Error:", err);
    return res.status(500).send({ message: "Internal server error" });
  }
};

