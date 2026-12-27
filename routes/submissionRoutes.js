const express = require("express");

const { protectUser } = require("../middleware/userMiddleware");
const { protect } = require("../middleware/authMiddleware");

const {
    submitHadith,
    getPendingHadiths,
    approveHadith,
    rejectHadith,
} = require("../controllers/submissionController");

const router = express.Router();

// User: Submit Hadith
router.post("/hadith", protectUser, submitHadith);

// Admin: Manage Hadith submissions
router.get("/hadiths", protect, getPendingHadiths);
router.post("/hadith/:id/approve", protect, approveHadith);
router.delete("/hadith/:id/reject", protect, rejectHadith);

module.exports = router;