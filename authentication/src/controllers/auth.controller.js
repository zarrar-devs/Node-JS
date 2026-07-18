const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { username, email, password } = req.body;

  try {
    const user = await userModel.create({
      username,
      email,
      password,
    });

    const jwt_secret = process.env.JWT_SECRET;

    const token = jwt.sign({ id: user._id }, jwt_secret);

    res.cookie('token',token)

    res.status(201).json({
      message: "user created.",
      user,
    });
  } catch (error) {
    console.log(`REGISTER USER ERROR: ${error}`);
    res.status(500).json({
      message: "an error occured.",
    });
  }
}



module.exports = { registerUser };
