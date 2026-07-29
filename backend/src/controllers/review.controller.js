import Review from "../models/review.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { findOrCreateCompanyByName } from "../utils/company.util.js";

// POST /api/reviews
export const createReview = asyncHandler(async (req, res) => {
  const {
    companyName,
    companyId,
    ctc,
    inHandSalary,
    bondDuration,
    jobRole,
    roleClarityRating,
    workCultureRating,
    interviewExperience,
    pros,
    cons,
  } = req.body;

  let resolvedCompanyId = companyId;

  if (companyName) {
    const company = await findOrCreateCompanyByName(companyName);
    resolvedCompanyId = company._id;
  }

  if (!resolvedCompanyId) {
    return res.status(400).json({
      success: false,
      message: "Company name is required",
      data: null,
    });
  }

  const reviewPayload = {
    companyId: resolvedCompanyId,
    user: req.user._id,
    status: "pending",
    ctc,
    inHandSalary,
    bondDuration: bondDuration || "None",
    jobRole,
    roleClarityRating,
    workCultureRating,
    interviewExperience,
  };

  if (typeof pros === "string" && pros.trim()) {
    reviewPayload.pros = pros.trim();
  }
  if (typeof cons === "string" && cons.trim()) {
    reviewPayload.cons = cons.trim();
  }

  const review = await Review.create(reviewPayload);

  res.status(201).json({
    success: true,
    message: "Review submitted. Awaiting admin approval.",
    data: review,
  });
});

// GET /api/reviews/company/:companyId — approved only (anonymous)
export const getCompanyReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({
    companyId: req.params.companyId,
    status: "approved",
  })
    .select("-user")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Company reviews fetched",
    data: reviews,
  });
});

// GET /api/reviews/my-reviews
export const getMyReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ user: req.user._id })
    .populate("companyId", "name")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Your reviews fetched",
    data: reviews,
  });
});

// GET /api/reviews/admin/all
export const getAllReviewsAdmin = asyncHandler(async (req, res) => {
  const reviews = await Review.find()
    .populate("companyId", "name")
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "All reviews fetched",
    data: reviews,
  });
});

// GET /api/reviews/admin/approved
export const getApprovedReviewsAdmin = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ status: "approved" })
    .populate("companyId", "name industry location logoUrl")
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Approved reviews fetched",
    data: reviews,
  });
});

// PATCH /api/reviews/admin/:id/approve
export const approveReview = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true }
  );

  if (!review) {
    return res.status(404).json({
      success: false,
      message: "Review not found",
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    message: "Review approved",
    data: review,
  });
});

// PATCH /api/reviews/admin/:id/reject
export const rejectReview = asyncHandler(async (req, res) => {
  const { rejectionReason } = req.body;

  const review = await Review.findByIdAndUpdate(
    req.params.id,
    {
      status: "rejected",
      rejectionReason: rejectionReason || "Rejected by admin",
    },
    { new: true }
  );

  if (!review) {
    return res.status(404).json({
      success: false,
      message: "Review not found",
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    message: "Review rejected",
    data: review,
  });
});

// DELETE /api/reviews/admin/:id
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);

  if (!review) {
    return res.status(404).json({
      success: false,
      message: "Review not found",
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    message: "Review deleted",
    data: null,
  });
});
