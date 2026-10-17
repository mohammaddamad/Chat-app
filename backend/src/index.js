import express from "express";
import dotenve from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connectDB } from "./lib/db.js";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
dotenve.config();
const app = express();

const port = process.env.port;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5175/",
    credentials: true,
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);

app.listen(port, () => {
  console.log("server is runnig on port:" + port);
  connectDB();
});
