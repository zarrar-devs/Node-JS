import { Users } from "../models/user.model";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

async function registerUser(req: Request, res: Response) {
  const { username, email, password, role = "user" } = req.body;

  if (!username || !email || !password)
    return res
      .status(400)
      .json({ message: 'message: "All fields are required' });

  try {
    const isUserAlreadyExists = await Users.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserAlreadyExists)
      return res.status(409).json({ message: "user already exits" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await Users.create({
      username,
      email,
      password: hashedPassword,
      role,
    });

    const jwt_secret: string = process.env.JWT_SECRET!;

    const token = jwt.sign({ id: user._id, role: user.role }, jwt_secret, {
      expiresIn: "7d",
    });

    res.cookie("token", token);
    res.status(201).json({
      message: "user created successfully",
      user: {
        email: user.email,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "an error occured.",
      error,
    });
  }
}

async function loginUser(req: Request, res: Response) {
  const { username, email, password } = req.body;

  try {
    const user = await Users.findOne({
      $or: [{ email }, { username }],
    });

    if (!user) {
      return res.status(401).json({ message: "invalid credentials." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid Password.",
      });
    }

    const jwt_secret: string = process.env.JWT_SECRET!;

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      jwt_secret,
      {
        expiresIn: "7d",
      },
    );

    res.cookie('token',token);

    return res.status(200).json({
        message: 'LOGIN SUCCESS',
        user: {
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })
  } catch (error) {
    console.log(`login user error`);
    res.status(500).json({
      message: "an error occured.",
    });
  }
}

export { registerUser,loginUser };
