// Load environment variables from .env
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware: parse incoming JSON request bodies.
app.use(express.json());

// Mount all course endpoints under /api/courses.
app.use("/api/courses", courseRouter);

// Simple home route to show that the API is running.
app.get("/", (req, res) => {
    res.json({
        message: "Course Management API is running",
        endpoints: "/api/courses"
    });
});

// Handle requests to endpoints that do not exist.
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Central error handler for validation, malformed JSON, and server errors.
app.use((err, req, res, next) => {
    console.error(err);

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON request body" });
    }

    if (err.name === "ValidationError" || err.name === "CastError") {
        return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: "Internal server error" });
});

// Connect to MongoDB first, then start accepting requests.
async function startServer() {
    if (!process.env.MONGODB_URI) {
        console.error(
            "Missing MONGODB_URI. Create a .env file using .env.example and add your MongoDB connection string."
        );
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB successfully");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Could not connect to MongoDB:", error.message);
        process.exit(1);
    }
}

// Export app to make it easier to test, and only start it when run directly.
if (require.main === module) {
    startServer();
}

module.exports = app;
