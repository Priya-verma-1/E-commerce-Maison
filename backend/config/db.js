import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Error connecting to DB:", error.message);
    console.log("URI", process.env.MONGO_URI)

    process.exit(1);
  }
};

export default connectDB;