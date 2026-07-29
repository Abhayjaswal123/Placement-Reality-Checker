import asyncHandler from "../utils/asyncHandler.js";

// Allow only admin accounts
export const adminOnly = asyncHandler(async (req, res, next) => {
  if (req.user?.accountType !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin only.",
      data: null,
    });
  }
  next();
});
