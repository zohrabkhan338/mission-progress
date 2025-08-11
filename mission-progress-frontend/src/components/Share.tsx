import React, { useState } from "react";
import { useSelector } from "react-redux";
import { progressMission } from "../services/mission.services";
import type { RootState } from "../redux/store";
import "./../styles/share.css";

interface ShareProps {
  onProgress: () => void;
  missionId: string;
}

const Share: React.FC<ShareProps> = ({ onProgress, missionId }) => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const token = useSelector((state: RootState) => state.auth.token);

  const handleShare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && !loading) {
      setLoading(true);
      // Log email for now
      console.log("Shared with email:", email);
      // Progress the share mission
      await progressMission(`${token}`, missionId);
      setEmail("");
      setShowModal(false);
      setLoading(false);
      onProgress();
    }
  };

  return (
    <div>
      <button className="share-btn" onClick={() => setShowModal(true)}>
        Share
      </button>
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Share with a friend</h3>
            <form onSubmit={handleShare}>
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <button type="submit" disabled={loading || !email.trim()}>
                {loading ? "Sharing..." : "Share"}
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Share;
