import Team from "../models/Team.js";

export const createTeam = async (req, res) => {
  try {
    const { name, tournamentId } = req.body;

    const team = await Team.create({
      name,
      tournamentId
    });

    res.status(201).json({
      message: "Team created successfully",
      team
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
