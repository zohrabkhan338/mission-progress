import axios from "axios";

const API_URL = `${
  import.meta.env.VITE_SERVER_URL || "http://localhost:5000"
}/missions`;

export const getAllMissions = async (token: string) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getUserMissionProgress = async (token: string) => {
  const res = await axios.get(`${API_URL}/progress`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const progressMission = async (token: string, missionId: string) => {
  const res = await axios.post(
    `${API_URL}/progress`,
    { missionId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
