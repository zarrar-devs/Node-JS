const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB();

app.get("/", (req, res) => {
  res.send("server is runing");
});

app.listen("3000");
