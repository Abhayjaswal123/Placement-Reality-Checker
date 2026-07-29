import { Router } from "express";
import {
  uploadProof,
  getMyStatus,
  getAllVerifications,
  approveVerification,
  rejectVerification,
} from "../controllers/verification.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/admin.middleware.js";
import { uploadProof as uploadMiddleware } from "../middlewares/upload.middleware.js";

const router = Router();

router.post(
  "/upload-proof",
  protect,
  (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err) return next(err);
      next();
    });
  },
  uploadProof
);
router.get("/status", protect, getMyStatus);

router.get("/admin/all", protect, adminOnly, getAllVerifications);
router.patch("/admin/:id/approve", protect, adminOnly, approveVerification);
router.patch("/admin/:id/reject", protect, adminOnly, rejectVerification);

export default router;
