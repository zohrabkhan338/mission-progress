import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import MissionList from "../components/MissionList";
import SendMessage from "../components/SendMessage";
import Share from "../components/Share";
import {
  getAllMissions,
  getUserMissionProgress,
} from "../services/mission.services";
import Confetti from "react-confetti"; // npm install react-confetti
import "./../styles/home.css";
import { MISSIONS } from "../utils/constants";
import type { IMission } from "../utils/interfaces";

const Home: React.FC = () => {
  const token = useSelector((state: RootState) => state.auth.token);
  const [missions, setMissions] = useState<IMission[]>([]);
  const [progress, setProgress] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!token) return;
    getAllMissions(token).then(setMissions);
    getUserMissionProgress(token).then(setProgress);
  }, [token]);

  const send3DMsMission: IMission | undefined = useMemo(() => {
    return missions.find((m: any) => m.name === MISSIONS.sendDMs);
  }, [missions]);
  const shareMission: IMission | undefined = useMemo(() => {
    return missions.find((m: any) => m.name === MISSIONS.share);
  }, [missions]);
  const handleProgress = async () => {
    if (!token) return;
    await getUserMissionProgress(token).then(setProgress);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1500);
  };

  return (
    <div className="home-container">
      {showConfetti && <Confetti />}
      <h1>🎯 Missions</h1>
      <MissionList missions={missions} progress={progress} />
      <div style={{ marginTop: "2.5rem" }}>
        {send3DMsMission && (
          <SendMessage
            onProgress={handleProgress}
            missionId={send3DMsMission._id}
          />
        )}
        {shareMission && (
          <Share onProgress={handleProgress} missionId={shareMission._id} />
        )}
      </div>
    </div>
  );
};

export default Home;
