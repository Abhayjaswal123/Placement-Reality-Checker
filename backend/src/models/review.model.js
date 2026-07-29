import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    ctc: {
      type: Number,
      required: [true, "CTC is required"],
    },
    inHandSalary: {
      type: Number,
      required: [true, "In-hand salary is required"],
    },
    bondDuration: {
      type: String,
      default: "None",
    },
    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
    },
    roleClarityRating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    workCultureRating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    interviewExperience: {
      type: String,
      required: true,
    },
    pros: {
      type: String,
    },
    cons: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    rejectionReason: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema);

export default Review;
