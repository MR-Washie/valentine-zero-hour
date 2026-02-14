import express from "express";


const router = express.Router();


router.put("/verify/:id",async(req,res)=>{
await Location.findByIdAndUpdate(req.params.id,{verified:true});
res.send("Verified");
});


export default router;