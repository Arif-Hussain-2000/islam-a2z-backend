const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const userLogin = async (req, res) => {

    try {

        const { userId, password } = req.body;

        const user = await User.findOne({ userId });

        if (!user) {
            return res.status(401).json({
                message: "Invalid User ID or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid User ID or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            message: "Login successful",
            token: token
        });

    } catch (error) {

        console.log("User login error:", error);

        res.status(500).json({
            message: "Server error"
        });

    }
};

module.exports = { userLogin };