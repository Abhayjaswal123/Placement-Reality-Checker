import jwt from "jsonwebtoken";
import config from "../config/config.js";
import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";

// Verify access token from Authorization header
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please login.",
      data: null,
    });
  }

  try {
    const decoded = jwt.verify(token, config.accessTokenSecret);

    if (decoded.accountType === "admin") {
      req.user = {
        _id: decoded.id,
        email: decoded.email,
        accountType: "admin",
        name: "Admin",
      };
      return next();
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }

    req.user = {
      ...user.toObject(),
      accountType: "user",
    };
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Access token expired or invalid",
      data: null,
    });
  }
});
