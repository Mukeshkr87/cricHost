import Tournament from "../models/Tournament.js";

export const createTournament = async (req, res) => {
  try {
    const { name, location, startDate, endDate } = req.body;

    const tournament = await Tournament.create({
      name,
      location,
      startDate,
      endDate,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Tournament created successfully",
      tournament
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
