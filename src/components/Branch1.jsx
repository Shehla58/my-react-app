
// import React from "react";
// import "./Branch1.css";
// import { FaEllipsisV } from "react-icons/fa"; // Three-dot icon
// import { FaArrowDown } from "react-icons/fa"; // Downward arrow icon

// const BranchTable = () => {
//   // Table header data
//   const headers = [
//     "", "Branch Code", "POS Code", "Branch Name",
//     "Insurance Company Code", "Insurance Company Name",
//     "Invoice Number", "WIP Number", ""
//   ];

//   // Dummy data for table rows
//   const rows = Array(12).fill([
//     "", "", "Regular text column", "Regular text column",
//     "Regular text column", "Regular text column", "",
//     "Regular text column", <FaEllipsisV className="settings-icon" />
//   ]);

//   return (
//     <div className="table-container">
//       <table className="branch-table">
//         <thead>
//           <tr>
//             {headers.map((header, index) => (
//               <th key={index}>
//                 {header} {header && <FaArrowDown className="sort-icon" />}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row, rowIndex) => (
//             <tr key={rowIndex}>
//               {row.map((cell, cellIndex) => (
//                 <td key={cellIndex}>{cell}</td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default BranchTable;


import React, { useState, useEffect } from "react";
import "./Branch1.css";
import { FaEllipsisV, FaArrowDown } from "react-icons/fa"; 
import axios from "axios";

const BranchTable = () => {
  const [data, setData] = useState([]); // State to store API data
  const [token, setToken] = useState(""); // State to store auth token

  useEffect(() => {
    // Function to log in and get authentication token
    const login = async () => {
      try {
        const response = await axios.post("http://52.14.251.120/api/Auth/login", {
          username: "BranchUser", 
          password: "Test@1122",
        });

        const authToken = response.data.token;
        setToken(authToken);
        fetchData(authToken); // Fetch data after getting token
      } catch (error) {
        console.error("Login error:", error);
      }
    };

    // Function to fetch data from API
    const fetchData = async (authToken) => {
      try {
        const response = await axios.get("http://52.14.251.120/api/Claims/claims?pageNumber=1&pageSize=50", {
          headers: {
            accept: "*/*",
            authorizationHeader: authToken,
          },
        });

        setData(response.data); // Store API response in state
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    login(); // Call login when component mounts
  }, []);

  return (
    <div className="table-container">
      <table className="branch-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Branch Code <FaArrowDown className="sort-icon" /></th>
            <th>POS Code <FaArrowDown className="sort-icon" /></th>
            <th>Branch Name <FaArrowDown className="sort-icon" /></th>
            <th>Insurance Company Code <FaArrowDown className="sort-icon" /></th>
            <th>Insurance Company Name <FaArrowDown className="sort-icon" /></th>
            <th>Invoice Number <FaArrowDown className="sort-icon" /></th>
            <th>WIP Number <FaArrowDown className="sort-icon" /></th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.branchCode}</td>
                <td>{item.posCode}</td>
                <td>{item.branchName}</td>
                <td>{item.insuranceCompanyCode}</td>
                <td>{item.insuranceCompanyName}</td>
                <td>{item.invoiceNumber}</td>
                <td>{item.wipNumber}</td>
                <td><FaEllipsisV className="settings-icon" /></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">Loading data...</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BranchTable;
