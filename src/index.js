import express from "express";
import "dotenv/config";
import "../config/cloudinary.config.js";
import cors from "cors";

import v1Routes from "./routes/v1/index.js";


const app = express();

const PORT = process.env.PORT || 3000;
const allowedOrigin = process.env.FRONTEND_URL;



app.use(cors({
origin : allowedOrigin
}));

app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    message: "e-commerce shop API",
    status: "running",
    version: "1.0.0",
  });
});

app.use("/api/v1", v1Routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
