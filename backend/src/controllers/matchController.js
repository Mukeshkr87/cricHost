import Match from "../models/Match.js";

export const createMatch = async (req, res) => {
  try {
    const {
      tournamentId,
      teamA,
      teamB,
      venue,
      matchDate,
      overs,
      visibility,
      accessCode
    } = req.body;

    const match = await Match.create({
      tournamentId,
      teamA,
      teamB,
      venue,
      matchDate,
      overs,
      visibility,
      accessCode: visibility === "private" ? accessCode : null
    });

    res.status(201).json({
      message: "Match scheduled successfully",
      match
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateScore = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { score } = req.body;

    const updatedMatch = await Match.findByIdAndUpdate(
      matchId,
      { score, status: "live" },
      { new: true }
    );

    if (!updatedMatch)
      return res.status(404).json({ message: "Match not found" });

    // Broadcast score update using Socket.IO
    req.io.to(matchId).emit("scoreUpdate", updatedMatch);

    res.status(200).json({
      message: "Score updated successfully",
      updatedMatch
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
