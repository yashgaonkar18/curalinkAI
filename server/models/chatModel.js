import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },

  query: {
    type: String,
    required: true
  },

  disease: {
    type: String
  },

  response: {
    overview: String,
    insights: String,
    trials: Array,
    sources: Array
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Chat", chatSchema);