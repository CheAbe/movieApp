const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
	title: {
		type: String,
		required: [true, "Title is required"]
	},

	director: {
		type: String,
		required: [true, "Director is required"]
	},

	year: {
		type: Number,
		required: [true, "Year is required"]
	},

	description: {
    	type: String,
    	required: [true, "Movie description is required"]
  	},

  	genre: {
  		type: String,
    	required: [true, "Movie genre is required"]
  	},

  	comments: [
  		{
  			userId: {
  				type: String,
  				required: true
  			},

  			comments: {
  				type: String,
  				required: true
  			}
  		}
  	]

})

module.exports = mongoose.model('Movie', movieSchema);

