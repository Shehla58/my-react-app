
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";

// const Login = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//          const response = await fetch("http://localhost:5062/api/Auth/login",{
//         method: "POST",
//         headers: {
//           "Accept": "application/json",
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ username, password }),
//       });

//       const data = await response.json();
//       console.log("API Response:", data);

//       if (response.ok && data.token) {
//         localStorage.setItem("apiKey", data.token);
//         localStorage.setItem("userId", data.userId);
//         localStorage.setItem("userName", data.userName);

//         // Log the stored data to the console
//         console.log("Stored Data:");
//         console.log("API Key:", localStorage.getItem("apiKey"));
//         console.log("User ID:", localStorage.getItem("userId"));
//         console.log("User Name:", localStorage.getItem("userName"));

//         // Log entire localStorage content to the console
//         console.log("All Local Storage Data:", localStorage);

//         if (data.userName === "AccountantUser") {
//           navigate("/accountant");
//         } else if (data.userName === "JeddahHarmainUser") {
//           navigate("/Branch");
//         } 
//         else if (data.userName === "MakkahUser") {
//           navigate("/Branch");
//         }
//         else if (data.userName === "YanbuUser") {
//           navigate("/Branch");
//         }
//         else if (data.userName === "TaifUser") {
//           navigate("/Branch");
//         }
//         else if (data.userName === "AbhaUser") {
//           navigate("/Branch");
//         }
//         else if (data.userName === "MadinaManawaraUser") {
//           navigate("/Branch");
//         }
//         else if (data.userName === "NajranUser") {
//           navigate("/Branch");
//         }else if (data.userName === "TabukUser") {
//           navigate("/Branch");
//         }
//         else {
//           alert("Invalid Username! No route assigned.");
//         }
//       } else {
//         alert(data.message || "Login Failed");
//       }
//     } catch (error) {
//        console.error("Login error:", error);
//       alert("An error occurred. Please try again later.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h2 className="login-title">Login</h2>
//         <p className="login-subtitle">to get started</p>
//         <input
//           type="text"
//           placeholder="Username"
//           className="login-input"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="login-input"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <div className="login-forgot">
//           <a href="#" className="forgot-link">Forgot Password?</a>
//         </div>
//         <button className="login-button" onClick={handleLogin}>Login</button>
//         <p className="login-register">
//           New User? <a href="#" className="register-link">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:5062/api/Auth/login", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      console.log("API Response:", data);

      if (response.ok && data.token) {
        // Save token and user info to localStorage
        localStorage.setItem("apiKey", data.token);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("userName", data.userName);

        // Prepare dynamic headers for future authenticated requests
        const authHeaders = {
          authorizationheader: `Bearer ${data.token}`,
          "Content-Type": "application/json",
        };

        localStorage.setItem("authHeaders", JSON.stringify(authHeaders)); // Optional

        console.log("Stored Data:");
        console.log("API Key:", localStorage.getItem("apiKey"));
        console.log("User ID:", localStorage.getItem("userId"));
        console.log("User Name:", localStorage.getItem("userName"));

        // Navigate based on userName
        const branchUsers = [
          "JeddahHarmainUser",
          "MakkahUser",
          "YanbuUser",
          "TaifUser",
          "AbhaUser",
          "TaifUser",
          "NajranUser",
          "TabukUser",
        ];

        if (data.userName === "AccountantUser") {
          navigate("/accountant");
        } else if (branchUsers.includes(data.userName)) {
          navigate("/Branch");
        } else {
          alert("Invalid Username! No route assigned.");
        }
      } else {
        alert(data.message || "Login Failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        <p className="login-subtitle">to get started</p>
        <input
          type="text"
          placeholder="Username"
          className="login-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="login-forgot">
          <a href="#" className="forgot-link">Forgot Password?</a>
        </div>
        <button className="login-button" onClick={handleLogin}>Login</button>
        <p className="login-register">
          New User? <a href="#" className="register-link">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
