const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        default: 0
    },
    description: {
        type: String
    },
    // Link to logged-in user
    createdBy: {
        type: String,   // we store email because Day 3 uses email as login identity
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Movie", movieSchema);
