import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaPenNib } from "react-icons/fa";
import "./style.css";

const Header = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    updateUser();
    window.addEventListener("storageUpdate", updateUser);
    return () => window.removeEventListener("storageUpdate", updateUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("storageUpdate"));
    navigate("/");
  };

  return (
    <header className="header">
      <nav className="navbar">

        {/* Left Logo */}
        <div className="logo">
          <FaPenNib size={20} />
          ScriptSense
        </div>

        {/* Center Links */}
        <div className="nav-center">
          <ul className="nav-links">
            <li>
              <NavLink 
                to="/" 
                style={({ isActive }) => ({
                  color: isActive ? "#007bff" : "inherit"
                })}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/upload"
                style={({ isActive }) => ({
                  color: isActive ? "#007bff" : "inherit"
                })}
              >
                Upload
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/download"
                style={({ isActive }) => ({
                  color: isActive ? "#007bff" : "inherit"
                })}
              >
                Download
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right Side: Login/Signup or Logout */}
        <div className="nav-right">
          {user ? (
            <button
              className="logout-btn"
              onClick={handleLogout}
              style={{
                padding: "8px 18px",
                borderRadius: "6px",
                fontSize: "0.95rem",
                fontWeight: "500",
                textDecoration: "none",
                transition: "0.2s ease",
                backgroundColor: "black",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="login-btn">Login</Link>
              <Link to="/signup" className="signup-btn">Signup</Link>
            </>
          )}
        </div>

      </nav>
    </header>
  );
};

export default Header;