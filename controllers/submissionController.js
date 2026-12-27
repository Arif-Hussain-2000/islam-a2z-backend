const Submission = require("../models/submission");
const Hadith = require("../models/hadith");

// User submits Hadith
const submitHadith = async (req, res) => {
    try {
        const data = req.body;

        if (
            !data.bookId ||
            !data.chapterId ||
            data.hadithNumber == null
        ) {
            return res.status(400).json({
                message: "Book, chapter and hadith number are required",
            });
        }

        const submission = await Submission.create({
            type: "hadith",
            data,
            submittedBy: req.user.id,
        });

        res.status(201).json({
            message: "Hadith submitted for approval",
            submission,
        });

    } catch (error) {
        res.status(500).json({
            message: "Hadith submission failed",
            error: error.message,
        });
    }
};


// Admin gets pending Hadiths
const getPendingHadiths = async (req, res) => {
    try {
        const submissions = await Submission.find({
            type: "hadith",
            status: "pending",
        });

        res.json(submissions);

    } catch (error) {
        res.status(500).json({
            message: "Submissions not fetched",
            error: error.message,
        });
    }
};


// Admin approves Hadith
const approveHadith = async (req, res) => {
    try {
        const { id } = req.params;

        const submission = await Submission.findOne({
            _id: id,
            type: "hadith",
            status: "pending",
        });

        if (!submission) {
            return res.status(404).json({
                message: "Submission not found",
            });
        }

        // Admin can modify Hadith before approval
        const hadithData = Object.keys(req.body).length
            ? req.body
            : submission.data;

        if (
            !hadithData.bookId ||
            !hadithData.chapterId ||
            hadithData.hadithNumber == null
        ) {
            return res.status(400).json({
                message: "Book, chapter and hadith number are required",
            });
        }

        const hadith = await Hadith.create(hadithData);

        await Submission.findByIdAndDelete(id);

        res.json({
            message: "Hadith approved successfully",
            hadith,
        });

    } catch (error) {
        res.status(500).json({
            message: "Hadith approval failed",
            error: error.message,
        });
    }
};


// Admin rejects Hadith
const rejectHadith = async (req, res) => {
    try {
        const submission = await Submission.findOneAndDelete({
            _id: req.params.id,
            type: "hadith",
            status: "pending",
        });

        if (!submission) {
            return res.status(404).json({
                message: "Submission not found",
            });
        }

        res.json({
            message: "Hadith rejected successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: "Hadith rejection failed",
            error: error.message,
        });
    }
};


module.exports = {
    submitHadith,
    getPendingHadiths,
    approveHadith,
    rejectHadith,
};