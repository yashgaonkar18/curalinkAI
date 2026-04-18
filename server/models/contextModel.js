import mongoose from "mongoose";

const contextSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },

  lastDisease: {
    type: String
  },

  lastQuery: {
    type: String
  },

  history: [
    {
      query: String,
      timestamp: {
        type: Date,
        default: Date.now
      }
    }
  ]
});

export default mongoose.model("Context", contextSchema);