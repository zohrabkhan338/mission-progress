import React, { useState } from "react";
import { useSelector } from "react-redux";
import { progressMission } from "../services/mission.services";
import type { RootState } from "../redux/store";
import "./../styles/sendMessage.css";

interface SendMessageProps {
  onProgress: () => void;
  missionId: string;
}

const SendMessage: React.FC<SendMessageProps> = ({ onProgress, missionId }) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const token = useSelector((state: RootState) => state.auth.token);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !loading) {
      setLoading(true);
      await progressMission(`${token}`, missionId);
      setMessage("");
      onProgress();
      setLoading(false);
    }
  };

  return (
    <form className="send-message-form" onSubmit={handleSend}>
      <input
        type="text"
        placeholder="Type your DM here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !message.trim()}>
        {loading ? "Sending..." : "Send DM"}
      </button>
    </form>
  );
};

export default SendMessage;
