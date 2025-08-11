import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/auth";
import type { RootState } from "../redux/store";
import "./../styles/navbar.css";

const Navbar: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="navbar">
      <div className="navbar-center">{user?.name}</div>
      <button className="navbar-logout" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
