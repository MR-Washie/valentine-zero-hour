import cloudinary from "../config/cloudinary.js";
import Location from "../models/Location.js";

export const addLocation = async(req,res)=>{

  const file=req.files.image;

  const upload=await cloudinary.uploader.upload(file.tempFilePath);

  const location=await Location.create({
    ...req.body,
    image:upload.secure_url
  });

  res.json(location);
};
