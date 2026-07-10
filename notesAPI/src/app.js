const express = require("express");

const app = express();
app.use(express.json());

const notes = [];

app.post("/notes", (req, res) => {
  notes.push(req.body);

  res.status(201).json({
    message: "note created successfully.",
  });
});

app.get("/notes", (req, res) => {
  res.status(200).json({
    length: notes.length,
    notes,
  });
});

app.delete("/notes/:index", (req, res) => {
  const { index } = req.params;

  if (index > notes.length || index < 0) {
    return res.status(404).json({
      message: "Note not found.",
    });
  }

  const deletedNote = notes.splice(index, 1);

  res.status(200).json({
    message: "note deleted.",
    deletedNote,
  });
});

app.patch("/notes/:index", (req, res) => {
  const { index } = req.params;

  if (index < 0 || index > notes.length) {
    return res.status(404).json({
      message: "request not found!",
    });
  }

  Object.assign(notes[index], req.body);

  res.status(200).json({
    message: "the note has updated.",
    updatedNote: notes[index],
  });
});

module.exports = app;
