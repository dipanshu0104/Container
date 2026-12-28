import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

const verifyPassword = async (req, res, next) => {
  try {
    const { currentPassword } = req.body;

    if (!currentPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password is required.",
      });
    }

    const user = await User.findById(req.userId)
      .select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const isValid = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password.",
      });
    }

    req.verifiedUser = user;

    next();
  } catch (error) {
    console.error("Password verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Password verification failed.",
    });
  }
};

export default verifyPassword;
