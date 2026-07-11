const express = require("express");
const noteModel = require("./models/note.model");

const app = express();

app.use(express.json());

app.post("/notes", async (req, res) => {
  const data = req.body;

  try {
    await noteModel.create({
      title: data.title,
      description: data.description,
    });

    res.status(201).json({
      message: "note created.",
    });
  } catch (error) {
    console.log("ERROR", error);
    throw error;
  }
});

module.exports = app;
