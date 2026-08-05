const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let notes = [];
let nextId = 1;

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// POST a new note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  // Basic validation
  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  const newNote = {
    id: nextId++,
    title,
    content,
    createdAt: new Date()
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});