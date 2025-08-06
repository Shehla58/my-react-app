
import React from "react";
import "./Password.css";

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        <p className="login-subtitle">to get started</p>
        <input
          type="email"
          placeholder="its@gmail.com"
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          className="login-input"
        />
        <div className="login-forgot">
          <a href="#" className="forgot-link">
            Forgot Password?
          </a>
        </div>
        <button className="login-button">
          Continue
        </button>
        <p className="login-register">
          New User? <a href="#" className="register-link">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
