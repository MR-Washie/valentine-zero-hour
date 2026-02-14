import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  title:String,
  description:String,
  year:Number,
  lat:Number,
  lng:Number,
  image:String,
  verified:{type:Boolean,default:false}
});

export default mongoose.model("Location", locationSchema);
