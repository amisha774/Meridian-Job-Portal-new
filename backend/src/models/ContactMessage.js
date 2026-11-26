import mongoose, { Schema } from "mongoose";
const contactMessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);
const ContactMessage = mongoose.model("ContactMessage", contactMessageSchema);
export {
  ContactMessage
};
