import asyncHandler from "../utils/asyncHandler.js";

// Allow only verified placed students (not admin)
export const verifiedStudentOnly = asyncHandler(async (req, res, next) => {
  if (req.user?.accountType === "admin") {
    return res.status(403).json({
      success: false,
      message: "This route is for verified students only",
      data: null,
    });
  }

  if (!req.user?.isPlacedVerified) {
    return res.status(403).json({
      success: false,
      message: "Only verified placed students can perform this action",
      data: null,
    });
  }
  next();
});
