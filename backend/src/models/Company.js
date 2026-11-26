import mongoose, { Schema } from "mongoose";
const companySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [120, "Company name cannot exceed 120 characters"],
      index: true
    },
    description: {
      type: String,
      required: [true, "Company description is required"],
      trim: true,
      maxlength: [3e3, "Description cannot exceed 3000 characters"]
    },
    logo: {
      type: String,
      default: ""
    },
    banner: {
      type: String,
      default: ""
    },
    website: {
      type: String,
      trim: true,
      default: ""
    },
    location: {
      type: String,
      required: [true, "Company location is required"],
      trim: true,
      index: true
    },
    industry: {
      type: String,
      required: [true, "Industry is required"],
      trim: true,
      index: true
    },
    size: {
      type: String,
      trim: true,
      default: "50-200 employees"
    },
    foundedYear: {
      type: Number
    },
    recruiter: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    isVerified: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);
companySchema.index({ name: "text", description: "text", industry: "text", location: "text" });
const Company = mongoose.model("Company", companySchema);
export {
  Company
};
