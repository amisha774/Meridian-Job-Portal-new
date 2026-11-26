import mongoose, { Schema } from "mongoose";
const savedJobSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  job: {
    type: Schema.Types.ObjectId,
    ref: "Job",
    required: true,
    index: true
  },
  savedAt: {
    type: Date,
    default: Date.now
  }
});
savedJobSchema.index({ user: 1, job: 1 }, { unique: true });
const SavedJob = mongoose.model("SavedJob", savedJobSchema);
export {
  SavedJob
};
