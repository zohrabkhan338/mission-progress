import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "../redux/slices/auth";
import { login as loginApi } from "../services/auth.services";
import { getAllMissions } from "../services/mission.services";
import { progressMission } from "../services/mission.services";
import { MISSIONS } from "../utils/constants";
import "../styles/auth.css";

const Login = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const data = await loginApi(email, password);

      const missions = await getAllMissions(data.token);
      const loginMission = missions.find((m: any) => m.name === MISSIONS.login);
      if (loginMission) {
        await progressMission(data.token, loginMission._id);
      }
      dispatch(setCredentials({ user: data.user, token: data.token }));
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        {error && <div className="error">{error}</div>}
      </form>
      <a href="/signup">Don't have an account? Sign up</a>
    </div>
  );
};

export default Login;
