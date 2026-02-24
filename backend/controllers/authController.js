import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js"; // ✅ imported from utils

export const registerUser = async (req, res, next) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      return next(new Error("User already exists"));
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    //await user.save();

    res.status(201).json({ message: "User registered succesfully" })

    // res.json({
    //   _id: user.id,
    //   name: user.name,
    //   email: user.email,
    //   isAdmin: user.isAdmin,
    //   token: generateToken(user._id, user.isAdmin),
    // });
  } catch (error) {
    next(error); // ✅ passes error to errorMiddleware
  }
};

export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id, user.isAdmin),
      });
    } else {
      res.status(401);
      return next(new Error("Invalid credentials"));
    }
  } catch (error) {
    next(error); // ✅ centralized error handling
  }
};

// Update user profile
export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (user) {
      // Allow updating name and email
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;

      // If password provided, hash it before saving
      if (req.body.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(req.body.password, salt);
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        isAdmin: updatedUser.isAdmin,
      });
    } else {
      res.status(404);
      return next(new Error("User not found"));
    }
  } catch (error) {
    next(error);
  }
};

// Logout user
export const logoutUser = async (req, res, next) => {
  try {
    // If using JWT in cookies, clear it
    res.cookie("jwt", "", {
      httpOnly: true,
      expires: new Date(0),
    });

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

// Delete user account
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.user.id);

    if (!user) {
      res.status(404);
      return next(new Error("User not found"));
    }

    // await user.remove();
    res.status(200).json({ message: "Account deleted successfully" });
  } catch (error) {
    next(error);
  }
};


// Admin: Get all users
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    // res.status(500).json({ error: err.message });
    next(err);
  }
};

// // Admin: Delete a user
// export const deleteUser = async (req, res, next) => {
//   try {
//     const { userId } = req.params;
//     const user = await User.findByIdAndDelete(userId);
//     if (!user) return res.status(404).json({ error: "User not found" });
//     res.json({ message: "User deleted successfully" });
//   } catch (err) {
//     // res.status(500).json({ error: err.message });
//     next(err);
//   }
// };

























// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// //import jwt from "jsonwebtoken";
// import generateToken from "../utils/generateToken.js";

// const generateToken = (user) => jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, 
//   { expiresIn: "30d" });

// export const registerUser = async (req, res) => {
//   const { name, email, password } = req.body;
//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: "User already exists" });

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await User.create({ name, email, password: hashedPassword });

//     res.json({ _id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin, 
//       token: generateToken(user) });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     const user = await User.findOne({ email });
//     if (user && await bcrypt.compare(password, user.password)) {
//       res.json({ _id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin,
//        token: generateToken(user) });
//     } else {
//       res.status(400).json({ message: "Invalid credentials" });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };