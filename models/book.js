const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  author: {
    type: String,
    required: true,
    trim: true,
  },

  aboutBook: {
    type: String,
    default: "",
  },

  aboutAuthor: {
    type: String,
    default: "",
  },
});

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;