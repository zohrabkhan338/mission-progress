import React from "react";
import "./../styles/missionList.css";

interface Mission {
  _id: string;
  name: string;
  description: string;
  totalSteps: number;
  totalXP: number;
}

interface MissionProgress {
  missionId: { _id: string };
  currentStep: number;
  completed: boolean;
  xpEarned: number;
}

interface MissionListProps {
  missions: Mission[];
  progress: MissionProgress[];
}

const MissionList: React.FC<MissionListProps> = ({ missions, progress }) => {
  const getProgress = (missionId: string) =>
    progress.find((p) => p.missionId._id === missionId);

  return (
    <div className="mission-list">
      {missions.map((mission) => {
        const prog = getProgress(mission._id);
        const steps = prog?.currentStep || 0;
        const completed = prog?.completed || false;
        return (
          <div className="mission-card" key={mission._id}>
            <h3>{mission.name}</h3>
            <p>{mission.description}</p>
            <div className="progress-bar-bg">
              <div
                className="progress-bar"
                style={{
                  width: `${(steps / mission.totalSteps) * 100}%`,
                  background: completed ? "#48c774" : "#6c63ff",
                }}
              />
            </div>
            <div className="progress-info">
              {steps} / {mission.totalSteps} steps | XP: {mission.totalXP}
              {completed && (
                <span className="completed-badge">✓ Completed</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MissionList;
