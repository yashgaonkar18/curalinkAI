import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000, // Wait 15s to bypass extreme lag
      family: 4 
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Error! (Did you allow 0.0.0.0/0 in Atlas?):", error.message);
  }
};

export default connectDB;