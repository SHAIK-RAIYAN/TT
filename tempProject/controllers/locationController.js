import { locationModel } from "../models/Location.js";

async function getLocation(req, res) {
  const location = await locationModel.find();

  res.status(200).json(location);
}

async function createLocation(req, res) {
  try {
    const { name, state, address, city } = req.body;

    const location = await locationModel.create({
      name,
      state,
      address,
      state,
      city,
    });
    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export { createLocation, getLocation };
