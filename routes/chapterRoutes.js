const express = require("express");
const { protect, protectAdminOrUser } = require("../middleware/authMiddleware");
const {
  getChapters,
  getChapterById,
  createChapters,
  updateChapters,
} = require("../controllers/chapterController");

const router = express.Router();

router.get("/", getChapters);

router.get("/:id", getChapterById);

router.post("/", protectAdminOrUser, createChapters);
router.put("/:id", protect, updateChapters);
console.log("Middleware check:", {
  protect: typeof protect,
  protectAdminOrUser: typeof protectAdminOrUser,
  createChapters: typeof createChapters
});
module.exports = router;
