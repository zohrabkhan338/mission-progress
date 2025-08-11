import dotenv from "dotenv";
// Load env variables
dotenv.config();
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
import missionRoutes from "./routes/mission.routes";
import authRoutes from "./routes/auth.routes";
import { CORS_CONFIG } from "./config/cors";
import { seedMissions } from "./seed/seedMissions";

// Connect to MongoDB
connectDB();
const app = express();

app.use(cors(CORS_CONFIG));
app.use(express.json());

app.use("/missions", missionRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
seedMissions();
