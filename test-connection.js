import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

console.log("Testing connection with:", process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully with .env credentials");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1);
  });
