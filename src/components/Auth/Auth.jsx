
import React from "react";
import { FaEyeSlash } from "react-icons/fa";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import "./Auth.css";

const PasswordScreen = () => {
  return (
    <div className="password-wrapper">
      <div className="password-container">
        <img src="/male.jpg" alt="Profile" className="profile-image" />
        <h2 className="title">GoUnstoppable™</h2>

        {/* Black box around password input */}
        <div className="password-box">
          <FaEyeSlash className="icon-left" />
          <input type="password" placeholder="Password" className="password-field" />
          <IoArrowForwardCircleOutline className="icon-right" />
        </div>

        <p className="forgot-password">Forgot Password?</p>
      </div>
    </div>
  );
};

export default PasswordScreen;
