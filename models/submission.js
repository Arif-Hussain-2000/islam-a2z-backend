const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ["hadith"],
        required: true,
    },

    data: {
        type: mongoose.Schema.Types.Mixed,
        required: true,
    },

    submittedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    status: {
        type: String,
        default: "pending",
    },
});

const Submission =
    mongoose.models.Submission ||
    mongoose.model("Submission", submissionSchema);
module.exports = Submission;