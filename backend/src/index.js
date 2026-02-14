// import express from "express";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import cors from "cors";


// import { connectDB } from "./lib/db.js";


// import authRoutes from './routes/auth.route.js';
// import map from "./routes/map.route.js";

// dotenv.config();

// const app = express()
// const port = process.env.PORT;

// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ limit: "10mb", extended: true }))
// app.use(cookieParser());


// app.use(
//   cors({
//     origin: "http://localhost:5173/",
//     credentials: true,
//   })
// );



// app.use("/api/auth", authRoutes);
// app.use("/api/map", map);


// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
//   connectDB();

// })



import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connectDB } from "./lib/db.js";

import authRoutes from './routes/auth.route.js';
import mapRoutes from "./routes/map.route.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// ✅ Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());

// ✅ CORS middleware
app.use(
  cors({
    origin: "http://localhost:5173", // NO trailing slash!
    credentials: true,               // allow cookies/auth headers
  })
);

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/map", mapRoutes);

// ✅ Test route to verify CORS
app.get("/api/test", (req, res) => {
  res.json({ message: "CORS is working!" });
});

// ✅ Start server and connect to DB
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  connectDB();
});