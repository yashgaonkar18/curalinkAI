import mongoose from "mongoose";

const cacheSchema = new mongoose.Schema({
  query: String,
  disease: String,

  papers: Array,
  trials: Array,

  createdAt: {
    type: Date,
    default: Date.now,
    expires: 3600 // auto delete after 1 hour
  }
});

export default mongoose.model("Cache", cacheSchema);