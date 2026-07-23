import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { connectDB } from "./config/db.js";
import agentRoutes from "./routes/agent.js";
import limiter from "./middleware/ratelimiter.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(limiter);

app.use("/agent", agentRoutes);

app.listen(process.env.PORT, () => {
  console.log("🚀 Server running - server.js:25");
});