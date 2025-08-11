import { Router } from "express";
import {
  getAllMissions,
  getUserMissionProgress,
  progressMission,
} from "../controllers/mission.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", getAllMissions);
router.get("/progress", authMiddleware, getUserMissionProgress);
router.post("/progress", authMiddleware, progressMission);

export default router;
