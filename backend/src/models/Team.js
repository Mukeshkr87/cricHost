import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tournamentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tournament",
    required: true
  },
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: "Player" }]
}, { timestamps: true });

export default mongoose.model("Team", teamSchema);
