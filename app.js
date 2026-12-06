
const express = require("express");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("HTTPS Assignment 2 Server is running!");
});

// Assignment POST endpoint
app.post("/api/assignment2", (req, res) => {

    const { instructor, password } = req.body || {};
    const correctPassword = process.env.password;

    if (
        correctPassword &&
        instructor === "Will" &&
        password === correctPassword
    ) {
        return res.status(200)
            .type("text/plain")
            .send("Pallavi Sanwal");
    }

    return res.status(401)
        .send("Invalid credentials");
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
