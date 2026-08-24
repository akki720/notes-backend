const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");

// -------------------------
// MongoDB Schema
// -------------------------
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
});

// -------------------------
// MongoDB Model
// -------------------------
const Note = mongoose.model("Note", noteSchema);

// -------------------------
// Middleware
// -------------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// -------------------------
// EJS Setup
// -------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// -------------------------
// Home Route
// -------------------------
app.get("/", (req, res) => {
    res.render("index");
});

// -------------------------
// Submit Note
// -------------------------
app.post("/submit", async (req, res) => {

    try {
        const { title, content } = req.body;

        const note = await Note.create({
            title: title,
            content: content
        });

        console.log("Note saved:", note);

        res.send("Note saved successfully!");
    } catch (error) {
        console.log("Error saving note:", error);
        res.status(500).send("Error saving note");
    }

});

// -------------------------
// MongoDB Connection
// -------------------------
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
    console.error("MONGODB_URI is not set");
    process.exit(1);
}

mongoose.connect(mongoUri)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log("MongoDB error:", err);
    });

// -------------------------
// Start Server
// -------------------------
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});