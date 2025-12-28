import Player from "../models/Player.js";
import Team from "../models/Team.js";

export const createPlayer = async (req, res) => {
  try {
    const { name, age, role, teamId } = req.body;

    const player = await Player.create({
      name,
      age,
      role,
      teamId
    });

    await Team.findByIdAndUpdate(teamId, {
      $push: { players: player._id }
    });

    res.status(201).json({
      message: "Player added successfully",
      player
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
