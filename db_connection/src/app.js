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
    res.status(500).json({
      message: "an internal error occured.",
    });
  }
});

app.get("/notes", async (req, res) => {
  try {
    const notes = await noteModel.find();

    res.status(200).json({
      message: "NOTES FETCHED!",
      data: notes,
    });
  } catch (error) {
    console.log(`GET NOTES ERROR: ${error}`);
    res.status(500).json({
      message: "an internal error occured.",
    });
  }
});

app.delete("/notes/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedNote = await noteModel.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({
        message: "note not found!",
      });
    }

    res.status(200).json({
      message: "note deleted successfuly.",
    });
  } catch (error) {
    console.log(`DELETE NOTE ERROR: ${error}`);
    res.status(500).json({
      message: "an internal error occured.",
    });
  }
});

app.patch("/notes/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updateNote = await noteModel.findByIdAndUpdate(id, data, {
      new: true,
    });

    if (updateNote) {
      res.status(200).json({
        message: "note updated successfuly.",
      });
    }
    
  } catch (error) {
    console.log(`PATCH ERROR: ${error}`);
    res.status(500).json({
      message: "an internal error occured.",
    });
  }
});

module.exports = app;
