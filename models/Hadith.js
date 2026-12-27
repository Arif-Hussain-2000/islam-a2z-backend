const mongoose = require("mongoose");

const hadithSchema = new mongoose.Schema({
    bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true
    },

    chapterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chapter",
        required: true
    },

    hadithNumber: {
        type: Number,
        required: true
    },

    hadithTitle: {
        type: String
    },

    citation: {
        type: String
    },

    arabic: {
        type: String
    },

    urdu: {
        type: String
    },

    english: {
        type: String
    },

    roman: {
        type: String
    },

    explanation: {
        urdu: String,
        english: String,
        roman: String
    },

    narrator: {
        urdu: String,
        english: String
    }
});

const hadith = mongoose.models.Hadith ||
    mongoose.model("Hadith", hadithSchema);

module.exports = hadith;    