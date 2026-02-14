import Location from "../models/map.model.js";

export const addLocation = async (req, res) => {
  const { lat, lng } = req.body;

  const location = await Location.create({ lat, lng });

  res.json(location);
};

export const getLocations = async (req, res) => {
  const locations = await Location.find();
  res.json(locations);
};
