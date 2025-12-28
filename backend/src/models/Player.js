import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  role: { type: String, enum: ["batsman", "bowler", "all-rounder", "wicket-keeper"] },
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Player", playerSchema);
