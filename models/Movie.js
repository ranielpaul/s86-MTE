const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: [true, 'Username is Required']
    },
    comment: {
        type: String,
        required: [true, 'Comment is Required']
    },
});

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title Name is Required'],
    },
    director: {
        type: String,
        required: [true, 'Director Name is Required'],
    },   
    year: {
        type: String,
        required: [true, 'Year is Required'],
    },
    description: {
        type: String,
        required: [true, 'Description is Required'],
    },    
    genre: {
        type: String,
        required: [true, 'Genre is Required']
    },
    comments: [commentSchema]
});

module.exports = mongoose.model('Movie', movieSchema);