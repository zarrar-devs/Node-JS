const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Server is runing.");
});

app.get("/home", (req, res) => {

  res.send({
    data: [
        'game',
        'same'
    ]
  });
});

app.listen("3000");
