const express = require("express");
const router = express.Router();
const {protectUser} = require("../middleware/userMiddleware");
const { userLogin } = require("../controllers/userController");

router.post("/login", userLogin);
router.get("/me", protectUser, (req, res) => {

    res.json({
        message: "User authenticated",
        user: req.user
    });

});
module.exports = router;