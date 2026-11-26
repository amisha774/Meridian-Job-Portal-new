import mongoose, { Schema } from "mongoose";
const newsletterSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email address"]
  },
  subscribedAt: {
    type: Date,
    default: Date.now
  }
});
const Newsletter = mongoose.model("Newsletter", newsletterSchema);
export {
  Newsletter
};
