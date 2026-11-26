
import mongoose from "mongoose";
import { env } from "./env.js";

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!env.mongoUri) {
    throw new Error("MONGODB_URI is missing in .env file");
  }

  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(
    `[DB] Connected to MongoDB Atlas: ${mongoose.connection.name}`
  );
}

async function disconnectDB() {
  await mongoose.disconnect();
}

export {
  connectDB,
  disconnectDB
};
