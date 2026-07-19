const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

// basic register
// async function registerUser(req, res) {
//   const { username, email, password } = req.body;

//   try {
//     const user = await userModel.create({
//       username,
//       email,
//       password,
//     });

//     const jwt_secret = process.env.JWT_SECRET;

//     const token = jwt.sign({ id: user._id }, jwt_secret);

//     res.cookie('token',token)

//     res.status(201).json({
//       message: "user created.",
//       user,
//     });
//   } catch (error) {
//     console.log(`REGISTER USER ERROR: ${error}`);
//     res.status(500).json({
//       message: "an error occured.",
//     });
//   }
// }

async function registerUser(req, res) {
  const { email, password, username } = req.body;

  const isUserExists = await userModel.findOne({ email });

  if(isUserExists){
    return res.status(409).json({
      message: 'the user already exists.'
    })
  }

  try {
    const user = await userModel.create({
      username,
      email,
      password,
    });

    const jwtSec = process.env.JWT_SECRET;

    const token = jwt.sign({ id: user._id }, jwtSec);

    res.cookies("token", token);

    res.status(201).json({
      message: "A new user has been registered.",
      user,
    });
  } catch (error) {
    console.log(`REGISTER USER ERROR: ${error}`);
    res.status(500).json({
      message: error,
    });
  }
}

module.exports = { registerUser };
