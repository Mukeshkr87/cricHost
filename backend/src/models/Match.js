import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
  tournamentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tournament",
    required: true
  },
  teamA: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: true
  },
  teamB: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: true
  },
  venue: { type: String },
  matchDate: { type: Date, required: true },
  overs: { type: Number, default: 20 },

  // Public / Private Access
  visibility: {
    type: String,
    enum: ["public", "private"],
    default: "public"
  },
  accessCode: { type: String, default: null },

  // Score Fields (will be updated later)
  score: {
    teamA: { runs: { type: Number, default: 0 }, wickets: { type: Number, default: 0 }, overs: { type: Number, default: 0 } },
    teamB: { runs: { type: Number, default: 0 }, wickets: { type: Number, default: 0 }, overs: { type: Number, default: 0 } }
  },

  // Status
  status: { type: String, enum: ["upcoming", "live", "completed"], default: "upcoming" }
}, { timestamps: true });

export default mongoose.model("Match", matchSchema);
