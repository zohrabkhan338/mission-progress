import { Request, Response } from "express";
import Mission from "../models/mission.model";
import MissionProgress from "../models/missionProgress.model";

// Get all missions
export const getAllMissions = async (_req: Request, res: Response) => {
  const missions = await Mission.find();
  res.json(missions);
};

export const getUserMissionProgress = async (req: Request, res: Response) => {
  //  @ts-ignore
  const userId = req.user.id;
  const progress = await MissionProgress.find({ userId }).populate("missionId");
  res.json(progress);
};

export const progressMission = async (req: Request, res: Response) => {
  const { missionId } = req.body;
  //  @ts-ignore
  const userId = req.user.id;

  const mission = await Mission.findById(missionId);
  if (!mission) return res.status(404).json({ message: "Mission not found" });

  let progress = await MissionProgress.findOne({ userId, missionId });
  if (!progress) {
    progress = new MissionProgress({
      userId,
      missionId,
      currentStep: 0,
      completed: false,
      xpEarned: 0,
    });
  }

  if (progress.completed) {
    return res.status(400).json({ message: "Mission already completed" });
  }

  progress.currentStep += 1;
  progress.xpEarned += mission.xpPerStep;

  if (progress.currentStep >= mission.totalSteps) {
    progress.completed = true;
    progress.xpEarned = mission.totalXP;
  }

  await progress.save();

  res.json({
    message: progress.completed ? "Mission completed!" : "Progress updated",
    progress,
  });
};
