require("dotenv").config();
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createUser = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        const existingUser = await User.findOne({
            userId: process.env.USER_ID
        });

        if (existingUser) {
            console.log("User already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.USER_PASSWORD,
            10
        );

        await User.create({
            userId: process.env.USER_ID,
            password: hashedPassword,
            role: "user"
        });

        console.log("User created successfully");

    } catch (error) {

        console.log("Error creating user:", error);

    } finally {

        await mongoose.disconnect();

    }
};

createUser();