import User from "../models/user.model.js";
import Verification from "../models/verification.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { uploadProofFile } from "../utils/proofStorage.util.js";

// POST /api/verification/upload-proof
export const uploadProof = asyncHandler(async (req, res) => {
  const { companyName } = req.body;

  if (!companyName) {
    return res.status(400).json({
      success: false,
      message: "Company name is required",
      data: null,
    });
  }

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Proof document is required",
      data: null,
    });
  }

  const user = await User.findById(req.user._id);

  if (user.verificationStatus === "pending") {
    return res.status(400).json({
      success: false,
      message: "You already have a pending verification request",
      data: null,
    });
  }

  if (user.verificationStatus === "approved") {
    return res.status(400).json({
      success: false,
      message: "You are already verified",
      data: null,
    });
  }

  const { proofUrl, proofPublicId } = await uploadProofFile(req.file);

  const verification = await Verification.create({
    user: req.user._id,
    companyName,
    proofUrl,
    proofPublicId,
    status: "pending",
  });

  user.verificationStatus = "pending";
  await user.save();

  res.status(201).json({
    success: true,
    message: "Proof uploaded successfully. Awaiting admin approval.",
    data: verification,
  });
});

// GET /api/verification/status
export const getMyStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select(
    "verificationStatus isPlacedVerified"
  );

  const latestVerification = await Verification.findOne({
    user: req.user._id,
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Verification status fetched",
    data: {
      verificationStatus: user.verificationStatus,
      isPlacedVerified: user.isPlacedVerified,
      latestVerification,
    },
  });
});

// GET /api/verification/admin/all
export const getAllVerifications = asyncHandler(async (req, res) => {
  const verifications = await Verification.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "All verification requests fetched",
    data: verifications,
  });
});

// PATCH /api/verification/admin/:id/approve
export const approveVerification = asyncHandler(async (req, res) => {
  const verification = await Verification.findById(req.params.id);

  if (!verification) {
    return res.status(404).json({
      success: false,
      message: "Verification request not found",
      data: null,
    });
  }

  verification.status = "approved";
  await verification.save();

  const user = await User.findById(verification.user);
  user.isPlacedVerified = true;
  user.verificationStatus = "approved";
  await user.save();

  res.status(200).json({
    success: true,
    message: "Verification approved",
    data: verification,
  });
});

// PATCH /api/verification/admin/:id/reject
export const rejectVerification = asyncHandler(async (req, res) => {
  const { rejectionReason } = req.body;
  const verification = await Verification.findById(req.params.id);

  if (!verification) {
    return res.status(404).json({
      success: false,
      message: "Verification request not found",
      data: null,
    });
  }

  verification.status = "rejected";
  verification.rejectionReason = rejectionReason || "Rejected by admin";
  await verification.save();

  const user = await User.findById(verification.user);
  user.isPlacedVerified = false;
  user.verificationStatus = "rejected";
  await user.save();

  res.status(200).json({
    success: true,
    message: "Verification rejected",
    data: verification,
  });
});
