const express = require("express");
const ownerModel = require("../models/owner-model"); 
const router = express.Router(); 
const dotenv = require("dotenv");

// Load .env variables
dotenv.config();

router.get("/", (req, res) => {
    res.send("hey its working (GET /owners/)");
});

console.log("NODE_ENV =", process.env.NODE_ENV);

if (process.env.NODE_ENV === "development") {
    router.post("/create", async (req, res) => {
        try {
            console.log("POST /owners/create route hit");
            console.log("Request body:", req.body);

            let owners = await ownerModel.find();
            if (owners.length > 0) {
                return res.status(503).send("You don't have permission to create new owner");
            }

            const { fullname, email, password } = req.body;

            if (!fullname || !email || !password) {
                return res.status(400).send("All fields are required");
            }

            let createdOwner = await ownerModel.create({
                fullname,
                email,
                password,
            });

            console.log("Owner created:", createdOwner);
            res.status(201).send(createdOwner);
        } catch (error) {
            console.error("Error creating owner:", error);
            res.status(500).send("Internal server error");
        }
    });
}

module.exports = router;
