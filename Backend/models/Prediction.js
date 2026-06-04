import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    experience: {
      type: Number,
      required: true,
    },
    education: {
      type: String,
      required: true,
      enum: ["High School", "Bachelor's", "Master's", "PhD", "Other"],
    },
    skills: {
      type: [String],
      default: [],
    },
    minSalary: {
      type: Number,
    },
    maxSalary: {
      type: Number,
    },
    avgSalary: {
      type: Number,
    },
    currency: {
      type: String,
      default: "USD",
    },
    summary: {
      type: String,
    },
    yearlyTrend: {
  type: Map,
  of: Number,
  default: {},
},
  },
  {
    timestamps: true,
  }
);

const Prediction = mongoose.model("Prediction", predictionSchema);

export default Prediction;