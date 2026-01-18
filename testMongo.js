import mongoose from "mongoose";

const uri = "mongodb+srv://ragul:Test1234@cluster0.nqgdoab.mongodb.net/jobprepro?retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB Connection Failed:", err.message));
