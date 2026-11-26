import mongoose, { Schema } from "mongoose";
const applicationSchema = new Schema(
  {
    job: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: true,
      index: true
    },
    applicant: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    recruiter: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    resume: {
      url: { type: String, required: true },
      originalName: { type: String, required: true }
    },
    coverLetter: {
      type: String,
      trim: true,
      default: "",
      maxlength: [4e3, "Cover letter cannot exceed 4000 characters"]
    },
    status: {
      type: String,
      enum: ["pending", "reviewed", "shortlisted", "interview", "rejected", "hired", "withdrawn"],
      default: "pending",
      index: true
    },
    interviewDate: {
      type: Date
    },
    interviewMode: {
      type: String,
      enum: ["Video", "Phone", "On-site"]
    },
    interviewLink: {
      type: String,
      trim: true
    },
    recruiterNotes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });
const Application = mongoose.model("Application", applicationSchema);
export {
  Application
};
