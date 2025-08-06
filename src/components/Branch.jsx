
// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa"; // Three-dot icon
// import "./Branch.css";

//  const Branch = () => {
// //   const[filterData, setFilterData]= useState([]);
// //   useEffect(()=>{
// //     //API CALL to get all claims
// // http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1
// //     //data
// //     let myData= data.filter((x)=>x.branchName === 'JeddahHarmainUser');
// //     setFilterData(myData)
// //   })
//   return (
//     <div className="jeddah-container">
//       {/* Header Section */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table Section */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {Array(15).fill().map((_, index) => (
//               <tr key={index}>
//                 <td>127</td>
//                 <td>6D</td>
//                 <td>ABHA</td>
//                 <td>N000008</td>
//                 <td>Al-Etihad Cooperative Insurance Co.</td>
//                 <td>512701288</td>
//                 <td>B-27087</td>
//                 <td><FaEllipsisV /></td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

//  export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);

//   useEffect(() => {
//     // ✅ API call to get claims data
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             // ✅ Add your token here in Authorization header
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I",
//           },
//         });

//         const data = await response.json(); // ✅ Parse JSON response
//         console.log("CLAIMS RESPONSE:", data);

//         setClaimsData(data); // ✅ Save data in state
//       } catch (error) {
//         console.error("Error fetching claims:", error); // ❌ Handle error
//       }
//     };

//     fetchClaims(); // ✅ Call the function on component mount
//   }, []);

//   return (
//     <div className="jeddah-container">
//       {/* Header Section */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table Section */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* ✅ Loop through API data */}
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchCode}</td>
//                   <td>{item.posCode}</td>
//                   <td>{item.branchName}</td>
//                   <td>{item.insuranceCompanyCode}</td>
//                   <td>{item.insuranceCompanyName}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.vipNumber}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading or No Data Found</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           }
//         });

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);
//         setClaimsData(data);
//       } catch (error) {
//         console.error("Error fetching claims:", error);
//       }
//     };

//     fetchClaims();
//   }, []);

//   return (
//     <div className="jeddah-container">
//       {/* Header */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchCode}</td>
//                   <td>{item.posCode}</td>
//                   <td>{item.branchName}</td>
//                   <td>{item.insuranceCompanyCode}</td>
//                   <td>{item.insuranceCompanyName}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.vipNumber}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: " eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           }
//         });

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);

//         // Check if data.result is an array and set it
//         if (Array.isArray(data.claims)) {
//           setClaimsData(data.claims);
//         } else {
//           console.warn("Unexpected data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching claims:", error);
//       }
//     };

//     fetchClaims();
//   }, []);

//   return (
//     <div className="jeddah-container">
//       {/* Header */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchCode}</td>
//                   <td>{item.posCode}</td>
//                   <td>{item.branchName}</td>
//                   <td>{item.insuranceCompanyCode}</td>
//                   <td>{item.insuranceCompanyName}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.vipNumber}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I" // short for clarity
//           }
//         });

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);

//         if (Array.isArray(data.claims)) {
//           console.log("Sample item:", data.claims[0]); // Check actual field names
//           setClaimsData(data.claims);
//         } else {
//           console.warn("Unexpected data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching claims:", error);
//       }
//     };

//     fetchClaims();
//   }, []);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchCode || item.branch_code}</td>
//                   <td>{item.posCode}</td>
//                   <td>{item.branchName || item.branch_name}</td>
//                   <td>{item.insuranceCompanyCode || item.insurance_company_code}</td>
//                   <td>{item.insuranceCompanyName || item.insurance_company_name}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.vipNumber || item.vip_number}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             // Use "Authorization" header with a Bearer token
//             authorizationheader: " eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           }
//         });

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);

//         // If the API returns an object with a "claims" array, update the state.
//         if (Array.isArray(data.claims)) {
//           console.log("Sample item:", data.claims[0]);
//           setClaimsData(data.claims);
//         } else {
//           console.warn("Unexpected data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching claims:", error);
//       }
//     };

//     fetchClaims();
//   }, []);

//   return (
//     <div className="jeddah-container">
//       {/* Header */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   {/* Mapping API fields exactly:
//                       - BranchCode: using "branchId"
//                       - POSCode: using "posCode"
//                       - BranchName: not provided in API, using placeholder "N/A"
//                       - InsuranceCompanyCode: using "insuranceCompanyId"
//                       - InsuranceCompanyName: not provided in API, using placeholder "N/A"
//                       - InvoiceNumber: using "invoiceNumber"
//                       - VIPNumber: using "wipNumber"
//                   */}
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{"N/A"}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{"N/A"}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [insuranceCompanies, setInsuranceCompanies] = useState([]);

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           }
//         });

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);

//         if (Array.isArray(data.claims)) {
//           setClaimsData(data.claims);
//         } else {
//           console.warn("Unexpected claims data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching claims:", error);
//       }
//     };

//     const fetchBranches = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branches", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           }
//         });

//         const data = await response.json();
//         console.log("BRANCHES RESPONSE:", data);

//         if (Array.isArray(data)) {
//           setBranches(data);
//         } else {
//           console.warn("Unexpected branches data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching branches:", error);
//       }
//     };

//     const fetchInsuranceCompanies = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/InsuranceCompanies", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           }
//         });

//         const data = await response.json();
//         console.log("INSURANCE COMPANIES RESPONSE:", data);

//         if (Array.isArray(data)) {
//           setInsuranceCompanies(data);
//         } else {
//           console.warn("Unexpected insurance companies data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching insurance companies:", error);
//       }
//     };

//     fetchClaims();
//     fetchBranches();
//     fetchInsuranceCompanies();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branches.find((b) => b.id === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const insuranceCompany = insuranceCompanies.find(
//       (company) => company.insuranceCompanyId === insuranceCompanyId
//     );
//     return insuranceCompany ? insuranceCompany.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       {/* Header */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;
// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [insuranceCompanies, setInsuranceCompanies] = useState([]);

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I", // Use your token
//           },
//         });

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);  // Log the response for debugging

//         if (data && Array.isArray(data.claims)) {
//           setClaimsData(data.claims);
//         } else {
//           console.warn("Unexpected claims data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching claims:", error);
//       }
//     };

//     const fetchBranches = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branches", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8", // Use your token
//           },
//         });

//         const data = await response.json();
//         console.log("BRANCHES RESPONSE:", data);  // Log the response for debugging

//         if (Array.isArray(data)) {
//           setBranches(data);
//         } else {
//           console.warn("Unexpected branches data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching branches:", error);
//       }
//     };

//     const fetchInsuranceCompanies = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/InsuranceCompanies", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8", // Use your token
//           },
//         });

//         const data = await response.json();
//         console.log("INSURANCE COMPANIES RESPONSE:", data);  // Log the response for debugging

//         if (Array.isArray(data)) {
//           setInsuranceCompanies(data);
//         } else {
//           console.warn("Unexpected insurance companies data format:", data);
//         }
//       } catch (error) {
//         console.error("Error fetching insurance companies:", error);
//       }
//     };

//     fetchClaims();
//     fetchBranches();
//     fetchInsuranceCompanies();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branches.find((b) => b.id === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const insuranceCompany = insuranceCompanies.find(
//       (company) => company.insuranceCompanyId === insuranceCompanyId
//     );
//     return insuranceCompany ? insuranceCompany.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       {/* Header */}
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       {/* Table */}
//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;
// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [insuranceCompanies, setInsuranceCompanies] = useState([]);

//   const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"; // replace with valid token

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",

//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImRkYzY2Y2I3LTBmOGItNGQzMy1hMTAyLWYyYjgxNDc0M2FhMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDE5NzIxODgsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.nSMHVqzN_00jAGx6_jU7w9jR7GumgmgRGOVvSgn2e9I"
//           },
//         });

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Claims fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("CLAIMS RESPONSE:", data);

//         setClaimsData(data.claims || []);
//       } catch (error) {
//         console.error("Error fetching claims:", error.message);
//       }
//     };

//     const fetchBranches = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branch", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//           authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8"
//           },
//         });

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Branches fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("BRANCHES RESPONSE:", data);

//         setBranches(data || []);
//       } catch (error) {
//         console.error("Error fetching branches:", error.message);
//       }
//     };

//     const fetchInsuranceCompanies = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/InsuranceCompany", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8",
//           },
//         });

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Insurance Companies fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("INSURANCE COMPANIES RESPONSE:", data);

//         setInsuranceCompanies(data || []);
//       } catch (error) {
//         console.error("Error fetching insurance companies:", error.message);
//       }
//     };

//     fetchClaims();
//     fetchBranches();
//     fetchInsuranceCompanies();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branches.find((b) => b.id === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const insuranceCompany = insuranceCompanies.find(
//       (company) => company.insuranceCompanyId === insuranceCompanyId
//     );
//     return insuranceCompany ? insuranceCompany.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/public/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [insuranceCompanies, setInsuranceCompanies] = useState([]);

//   const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8"; // ✅ replace with your actual token

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8"
//           },
//         });

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Claims fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ CLAIMS RESPONSE:", data);
//         setClaimsData(data.claims || []);
//       } catch (error) {
//         console.error("❌ Error fetching claims:", error.message);
//       }
//     };

// const fetchBranches = async () => {
//   try {
//     const response = await fetch("http://localhost:5062/api/Branch", {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     if (!response.ok) {
//       const text = await response.text();
//       throw new Error(`Branches fetch failed: ${text}`);
//     }

//     const data = await response.json();
//     console.log("✅ BRANCHES RESPONSE:", data);
//     setBranches(data || []);
//   } catch (error) {
//     console.error("❌ Error fetching branches:", error.message);
//   }
// };
//     const fetchBranches = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branch", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//              authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8"

//             // Authorization: `Bearer ${token}`
//           },
//         });

//         console.log("🌐 RAW BRANCH RESPONSE:", response);

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Branches fetch failed (${response.status}): ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ BRANCHES RESPONSE:", data);
//         setBranches(data);
//       } catch (error) {
//         console.error("❌ Error fetching branches:", error.message);
//       }
//     };
//     const fetchInsuranceCompanies = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branch", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8"
//           },
//         });

//         console.log("🌐 RAW Insurance Companies RESPONSE:", response);

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Insurance Companies fetch failed (${response.status}): ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ INSURANCE COMPANIES RESPONSE:", data);
//         setInsuranceCompanies(data);
//       } catch (error) {
//         console.error("❌ Error fetching Insurance Companies:", error.message);
//       }
//     };



//     // const fetchInsuranceCompanies = async () => {
//     //   try {
//     //     const response = await fetch("http://localhost:5062/api/InsuranceCompany", {
//     //       method: "GET",
//     //       headers: {
//     //         "Content-Type": "application/json",
//     //       },
//     //     });

//     //     if (!response.ok) {
//     //       const text = await response.text();
//     //       throw new Error(`Insurance Companies fetch failed: ${text}`);
//     //     }

//     //     const data = await response.json();
//     //     console.log("✅ INSURANCE COMPANIES RESPONSE:", data);
//     //     setInsuranceCompanies(data || []);
//     //   } catch (error) {
//     //     console.error("❌ Error fetching insurance companies:", error.message);
//     //   }
//     // };

//     fetchClaims();
//     fetchBranches();
//     fetchInsuranceCompanies();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branches.find((b) => b.id === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const insuranceCompany = insuranceCompanies.find(
//       (company) => company.insuranceCompanyId === insuranceCompanyId
//     );
//     return insuranceCompany ? insuranceCompany.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [insuranceCompanies, setInsuranceCompanies] = useState([]);


//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1",
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Claims fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ CLAIMS RESPONSE:", data);
//         setClaimsData(data.claims || []);
//       } catch (error) {
//         console.error("❌ Error fetching claims:", error.message);
//       }
//     };

//     const fetchBranches = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branch", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         console.log("🌐 RAW BRANCH RESPONSE:", response);

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Branches fetch failed (${response.status}): ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ BRANCHES RESPONSE:", data);
//         setBranches(data);
//       } catch (error) {
//         console.error("❌ Error fetching branches:", error.message);
//       }
//     };

//     const fetchInsuranceCompanies = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/InsuranceCompany", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         console.log("🌐 RAW Insurance Companies RESPONSE:", response);

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Insurance Companies fetch failed (${response.status}): ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ INSURANCE COMPANIES RESPONSE:", data);
//         setInsuranceCompanies(data);
//       } catch (error) {
//         console.error("❌ Error fetching Insurance Companies:", error.message);
//       }
//     };

//     fetchClaims();
//     fetchBranches();
//     fetchInsuranceCompanies();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branches.find((b) => b.id === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const insuranceCompany = insuranceCompanies.find(
//       (company) => company.insuranceCompanyId === insuranceCompanyId
//     );
//     return insuranceCompany ? insuranceCompany.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [insuranceCompanies, setInsuranceCompanies] = useState([]);


//    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8";

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8"

//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Claims fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ CLAIMS:", data);
//         setClaimsData(data.claims || []);
//       } catch (error) {
//         console.error("❌ Error fetching claims:", error.message);
//       }
//     };

//     const fetchBranches = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Branch", {
//           headers: {
//             "Content-Type": "application/json",
//             authorizationheader: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Branches fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ BRANCHES:", data);
//         setBranches(data);
//       } catch (error) {
//         console.error("❌ Error fetching branches:", error.message);
//       }
//     };

//     const fetchInsuranceCompanies = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/InsuranceCompany", {
//           headers: {
//             "Content-Type": "application/json",
//            authorizationheader: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Insurance fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ INSURANCE COMPANIES:", data);
//         setInsuranceCompanies(data);
//       } catch (error) {
//         console.error("❌ Error fetching insurance companies:", error.message);
//       }
//     };

//     fetchClaims();
//     fetchBranches();
//     fetchInsuranceCompanies();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branches.find((b) => b.id === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const company = insuranceCompanies.find(
//       (c) => c.insuranceCompanyId === insuranceCompanyId
//     );
//     return company ? company.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   {/* <td>{item.invoiceNumber}</td>
//                   <td>{item.vipNumber}</td> */}
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [searchResults, setSearchResults] = useState([]);

//   const token =
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8";

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: token,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Claims fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ CLAIMS:", data);
//         setClaimsData(data.claims || []);
//       } catch (error) {
//         console.error("❌ Error fetching claims:", error.message);
//       }
//     };

//     const fetchSearchData = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("🔍 SEARCH API DATA:", data);
//         setSearchResults(data.results || []);
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchClaims();
//     fetchSearchData();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = searchResults.find(
//       (item) => item.branchId === branchId
//     );
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const company = searchResults.find(
//       (item) => item.insuranceCompanyId === insuranceCompanyId
//     );
//     return company ? company.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [claimsData, setClaimsData] = useState([]);
//   const [branchList, setBranchList] = useState([]);
//   const [insuranceCompanyList, setInsuranceCompanyList] = useState([]);

//   const token =
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8";

//   useEffect(() => {
//     const fetchClaims = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: token,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Claims fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("✅ CLAIMS:", data);
//         setClaimsData(data.claims || []);
//       } catch (error) {
//         console.error("❌ Error fetching claims:", error.message);
//       }
//     };

//     const fetchSearchData = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("🔍 SEARCH API DATA:", data);

//         setBranchList(data.results.filter(item => item.branchId));
//         setInsuranceCompanyList(data.results.filter(item => item.insuranceCompanyId));
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchClaims();
//     fetchSearchData();
//   }, []);

//   const getBranchName = (branchId) => {
//     const branch = branchList.find(item => item.branchId === branchId);
//     return branch ? branch.userName : "N/A";
//   };

//   const getInsuranceCompanyName = (insuranceCompanyId) => {
//     const company = insuranceCompanyList.find(
//       item => item.insuranceCompanyId === insuranceCompanyId
//     );
//     return company ? company.insuranceCompanyName : "N/A";
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>BranchCode↓</th>
//               <th>POSCode↓</th>
//               <th>BranchName↓</th>
//               <th>InsuranceCompanyCode↓</th>
//               <th>InsuranceCompanyName↓</th>
//               <th>InvoiceNumber↓</th>
//               <th>VIPNumber↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {claimsData.length > 0 ? (
//               claimsData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.branchId}</td>
//                   <td>{item.posCode}</td>
//                   <td>{getBranchName(item.branchId)}</td>
//                   <td>{item.insuranceCompanyId}</td>
//                   <td>{getInsuranceCompanyName(item.insuranceCompanyId)}</td>
//                   <td>{item.invoiceNumber}</td>
//                   <td>{item.wipNumber}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">Loading claims data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);

//   const token =
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8";

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("🔍 SEARCH API DATA:", data);
//         setSearchResults(data.results || []);
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, []);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>JEDDAH HARMAIN</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//             {/* <th>BranchCode↓</th> */}
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {searchResults.length > 0 ? (
//               searchResults.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);

//   // ✅ 1. Get logged-in userName from localStorage
//   const loggedInUser = localStorage.getItem("userName");

//   // ✅ 2. Map userName to actual branch name
//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("🔍 SEARCH API DATA:", data);

//         // ✅ 3. Filter according to user's branch name
//         const filtered = data.results?.filter(
//           (item) => item.branchName === userBranchName
//         );

//         setSearchResults(filtered || []);
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, [userBranchName]);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>{userBranchName || "Branch"} Data</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {searchResults.length > 0 ? (
//               searchResults.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data for this branch...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);

//   // ✅ Get logged-in userName from localStorage
//   const loggedInUser = localStorage.getItem("userName");

//   // ✅ Map userName to actual branch name
//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log("🔍 SEARCH API DATA:", data);

//         const allResults = data.results || [];

//         // ✅ Show filtered if logged in, otherwise show all
//         const filtered = userBranchName
//           ? allResults.filter((item) => item.branchName === userBranchName)
//           : allResults;

//         setSearchResults(filtered);
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, [userBranchName]);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>
//           {userBranchName
//             ? `${userBranchName} Branch Data`
//             : "All Branches Data (No Login)"}
//         </h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <span className="dropdown-icon">▼</span>


//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {searchResults.length > 0 ? (
//               searchResults.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data for this branch...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const navigate = useNavigate();

//   const loggedInUser = localStorage.getItem("userName");

//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   const handleDropdownToggle = () => {
//     setIsDropdownOpen((prev) => !prev);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         const allResults = data.results || [];

//         const filtered = userBranchName
//           ? allResults.filter((item) => item.branchName === userBranchName)
//           : allResults;

//         setSearchResults(filtered);
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, [userBranchName]);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>
//           {userBranchName
//             ? `${userBranchName} Branch Data`
//             : "All Branches Data (No Login)"}
//         </h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <div className="dropdown-icon" onClick={handleDropdownToggle}>
//             ▼
//           </div>
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-item">Branch Details</div>
//               <div className="dropdown-item" onClick={handleLogout}>
//                 Logout
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {searchResults.length > 0 ? (
//               searchResults.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data for this branch...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const navigate = useNavigate();

//   const loggedInUser = localStorage.getItem("userName") || "BranchUser";

//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   const handleDropdownToggle = () => {
//     setIsDropdownOpen((prev) => !prev);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=50",
//           {
//             headers: {
//               "Content-Type": "application/json",
//                authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         console.log(data,"res===>")
//         const allResults = data.results || [];
//         console.log(allResults,"res===>")
//          const filtered = userBranchName
//           ? allResults.filter((item) => item.branchName === userBranchName)
//           : allResults;

//         // const filtered = allResults.filter((item) => item.branchName === userBranchName);
//         // console.log(filtered,"res===>")
//         setSearchResults(filtered);
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, [userBranchName]);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>
//           {userBranchName
//             ? `${userBranchName} Branch Data`
//             : "All Branches Data"}
//         </h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <div className="dropdown-icon" onClick={handleDropdownToggle}>
//             ▼
//           </div>
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-item">
//                 👤 {loggedInUser || "Guest User"}
//               </div>
//               <div className="dropdown-item" onClick={handleLogout}>
//                 Logout
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {searchResults.length > 0 ? (
//               searchResults.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data for this branch...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Branch;


// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import "./Branch.css";

// const Branch = () => {
//   const [allResults, setAllResults] = useState([]);
//   const [filteredResults, setFilteredResults] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(20);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const navigate = useNavigate();
//   const loggedInUser = localStorage.getItem("userName");

//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=1000",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch data");
//         }

//         const data = await response.json();
//         const branchData = data.results.filter(
//           (item) => item.branchName === userBranchName
//         );

//         setAllResults(branchData);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, [userBranchName]);

//   useEffect(() => {
//     const start = (currentPage - 1) * rowsPerPage;
//     const end = start + rowsPerPage;
//     setFilteredResults(allResults.slice(start, end));
//   }, [allResults, currentPage, rowsPerPage]);

//   const totalPages = Math.ceil(allResults.length / rowsPerPage);

//   const generatePageNumbers = () => {
//     const pages = [];

//     if (totalPages <= 6) {
//       for (let i = 1; i <= totalPages; i++) pages.push(i);
//     } else {
//       if (currentPage <= 3) {
//         pages.push(1, 2, 3, "...", totalPages);
//       } else if (currentPage >= totalPages - 2) {
//         pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
//       } else {
//         pages.push(
//           1,
//           "...",
//           currentPage - 1,
//           currentPage,
//           currentPage + 1,
//           "...",
//           totalPages
//         );
//       }
//     }

//     return pages;
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>{userBranchName ? `${userBranchName} Branch Data` : "Branch Data"}</h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <div className="dropdown-icon" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>▼</div>
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-item">👤 {loggedInUser}</div>
//               <div className="dropdown-item" onClick={handleLogout}>Logout</div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="table-container">
//         <div className="pagination-controls">
//           <label>
//             Rows per page:{" "}
//             <select
//               value={rowsPerPage}
//               onChange={(e) => {
//                 setRowsPerPage(Number(e.target.value));
//                 setCurrentPage(1);
//               }}
//             >
//               <option value={10}>10</option>
//               <option value={20}>20</option>
//               <option value={50}>50</option>
//             </select>
//           </label>
//         </div>

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredResults.length > 0 ? (
//               filteredResults.map((item, i) => (
//                 <tr key={i}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">No data found for this branch.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="pagination">
//             <button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
//               ◀ Prev
//             </button>
//             {generatePageNumbers().map((page, i) =>
//               page === "..." ? (
//                 <span key={i} className="dots">...</span>
//               ) : (
//                 <button
//                   key={i}
//                   onClick={() => setCurrentPage(page)}
//                   className={currentPage === page ? "active-page" : ""}
//                 >
//                   {page}
//                 </button>
//               )
//             )}
//             <button onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>
//               Next ▶
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Branch;


// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);
//   const [filteredResults, setFilteredResults] = useState([]);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(20);
//   const navigate = useNavigate();

//   const loggedInUser = localStorage.getItem("userName") || "BranchUser";

//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   const handleDropdownToggle = () => {
//     setIsDropdownOpen((prev) => !prev);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   const handleRowsPerPageChange = (e) => {
//     setRowsPerPage(Number(e.target.value));
//     setCurrentPage(1);
//   };

//   const getPaginationRange = (totalPages, currentPage) => {
//     const range = [];
//     if (totalPages <= 7) {
//       for (let i = 1; i <= totalPages; i++) range.push(i);
//     } else {
//       if (currentPage <= 4) {
//         range.push(1, 2, 3, 4, 5, "...", totalPages);
//       } else if (currentPage >= totalPages - 3) {
//         range.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
//       } else {
//         range.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
//       }
//     }
//     return range;
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=5000",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,

//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         const allResults = data.results || [];

//         const userFiltered = allResults.filter((item) => item.branchName === userBranchName);
//         setSearchResults(userFiltered);
//         setFilteredResults(userFiltered);
//       } catch (error) {
//         console.error("❌ Error fetching data:", error.message);
//       }
//     };

//     fetchData();
//   }, [userBranchName]);

//   const indexOfLastRow = currentPage * rowsPerPage;
//   const indexOfFirstRow = indexOfLastRow - rowsPerPage;
//   const currentRows = filteredResults.slice(indexOfFirstRow, indexOfLastRow);
//   const totalPages = Math.ceil(filteredResults.length / rowsPerPage);
//   const paginationRange = getPaginationRange(totalPages, currentPage);

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>
//           {userBranchName
//             ? `${userBranchName} Branch Data`
//             : "All Branches Data"}
//         </h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <div className="dropdown-icon" onClick={handleDropdownToggle}>
//             ▼
//           </div>
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-item">👤 {loggedInUser}</div>
//               <div className="dropdown-item" onClick={handleLogout}>
//                 Logout
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="table-container">
//         <div className="pagination-controls">
//           <label>Rows per page:</label>
//           <select value={rowsPerPage} onChange={handleRowsPerPageChange}>
//             <option value={10}>10</option>
//             <option value={20}>20</option>
//             <option value={30}>30</option>
//             <option value={50}>50</option>
//           </select>
//         </div>

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentRows.length > 0 ? (
//               currentRows.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data found...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         <div className="pagination-buttons">
//           {paginationRange.map((page, index) =>
//             page === "..." ? (
//               <span key={index} className="dots">...</span>
//             ) : (
//               <button
//                 key={index}
//                 onClick={() => setCurrentPage(page)}
//                 className={page === currentPage ? "active" : ""}
//               >
//                 {page}
//               </button>
//             )
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);
//   const [filteredResults, setFilteredResults] = useState([]);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(20);

//   const navigate = useNavigate();

//   const loggedInUser = localStorage.getItem("userName");

//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   const handleDropdownToggle = () => {
//     setIsDropdownOpen((prev) => !prev);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   const totalPages = Math.ceil(filteredResults.length / rowsPerPage);

//   const paginatedData = filteredResults.slice(
//     (currentPage - 1) * rowsPerPage,
//     currentPage * rowsPerPage
//   );

//   const getPaginationButtons = () => {
//     const buttons = [];

//     if (totalPages <= 5) {
//       for (let i = 1; i <= totalPages; i++) {
//         buttons.push(i);
//       }
//     } else {
//       if (currentPage <= 3) {
//         buttons.push(1, 2, 3, "...", totalPages);
//       } else if (currentPage >= totalPages - 2) {
//         buttons.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
//       } else {
//         buttons.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
//       }
//     }

//     return buttons;
//   };

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=5000",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         const allResults = data.results || [];
//         setSearchResults(allResults);

//         // Apply filtering only if userBranchName is found (user is logged in)
//         if (userBranchName) {
//           const userResults = allResults.filter(item => item.branchName === userBranchName);
//           setFilteredResults(userResults);
//         } else {
//           setFilteredResults(allResults); // No login case
//         }

//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, [userBranchName]);

//   const handleRowsPerPageChange = (e) => {
//     setRowsPerPage(parseInt(e.target.value));
//     setCurrentPage(1);
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>
//           {userBranchName
//             ? `${userBranchName} Branch Data`
//             : "All Branches Data"}
//         </h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <div className="dropdown-icon" onClick={handleDropdownToggle}>
//             ▼
//           </div>
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-item">
//                 👤 {loggedInUser || "Guest User"}
//               </div>
//               <div className="dropdown-item" onClick={handleLogout}>
//                 Logout
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="table-container">
//         <div className="pagination-control">
//           <label>
//             Rows per page:
//             <select value={rowsPerPage} onChange={handleRowsPerPageChange}>
//               <option value={10}>10</option>
//               <option value={20}>20</option>
//               <option value={30}>30</option>
//               <option value={50}>50</option>
//             </select>
//           </label>
//         </div>

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedData.length > 0 ? (
//               paginatedData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td><FaEllipsisV /></td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data for this branch...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         <div className="pagination-buttons">
//           {getPaginationButtons().map((page, index) => (
//             <button
//               key={index}
//               className={page === currentPage ? "active" : ""}
//               onClick={() => typeof page === "number" && setCurrentPage(page)}
//               disabled={page === "..."}
//             >
//               {page}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Branch;

// import React, { useEffect, useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import "./Branch.css";

// const Branch = () => {
//   const [searchResults, setSearchResults] = useState([]);
//   const [filteredResults, setFilteredResults] = useState([]);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(20);

//   const navigate = useNavigate();

//   const loggedInUser = localStorage.getItem("userName");

//   const userBranchMap = {
//     JeddahHarmainUser: "JEDDAH HARMAIN",
//     MakkahUser: "MAKKAH",
//     YanbuUser: "YANBU",
//     TaifUser: "TAIF",
//     AbhaUser: "ABHA",
//     MadinaManawaraUser: "MADINA MANAWARA",
//     NajranUser: "NAJRAN",
//     TabukUser: "TABUK",
//   };

//   const userBranchName = userBranchMap[loggedInUser];

//   const handleDropdownToggle = () => {
//     setIsDropdownOpen((prev) => !prev);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   const totalPages = Math.ceil(filteredResults.length / rowsPerPage);

//   const paginatedData = filteredResults.slice(
//     (currentPage - 1) * rowsPerPage,
//     currentPage * rowsPerPage
//   );

//   const getPaginationButtons = () => {
//     const buttons = [];

//     if (totalPages <= 5) {
//       for (let i = 1; i <= totalPages; i++) {
//         buttons.push(i);
//       }
//     } else {
//       if (currentPage <= 3) {
//         buttons.push(1, 2, 3, "...", totalPages);
//       } else if (currentPage >= totalPages - 2) {
//         buttons.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
//       } else {
//         buttons.push(
//           1,
//           "...",
//           currentPage - 1,
//           currentPage,
//           currentPage + 1,
//           "...",
//           totalPages
//         );
//       }
//     }

//     return buttons;
//   };

//   useEffect(() => {
//     const fetchSearchData = async () => {
//       try {
//         const token = localStorage.getItem("apiKey");

//         const response = await fetch(
//           "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=5000",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Search API fetch failed: ${text}`);
//         }

//         const data = await response.json();
//         const allResults = data.results || [];
//         setSearchResults(allResults);

//         if (userBranchName) {
//           const userResults = allResults.filter(
//             (item) => item.branchName === userBranchName
//           );
//           setFilteredResults(userResults);
//         } else {
//           setFilteredResults(allResults);
//         }
//       } catch (error) {
//         console.error("❌ Error fetching search data:", error.message);
//       }
//     };

//     fetchSearchData();
//   }, [userBranchName]);

//   const handleRowsPerPageChange = (e) => {
//     setRowsPerPage(parseInt(e.target.value));
//     setCurrentPage(1);
//   };

//   return (
//     <div className="jeddah-container">
//       <header className="jeddah-header">
//         <h1>
//           {userBranchName
//             ? `${userBranchName} Branch Data`
//             : "All Branches Data"}
//         </h1>
//         <div className="profile-container">
//           <img src="/pic.png" alt="Profile" className="profile-pic" />
//           <div className="dropdown-icon" onClick={handleDropdownToggle}>
//             ▼
//           </div>
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-item">
//                 👤 {loggedInUser || "Guest User"}
//               </div>
//               <div className="dropdown-item" onClick={handleLogout}>
//                 Logout
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="table-container">
//         <div className="pagination-control">
//           <label>
//             Rows per page:
//             <select value={rowsPerPage} onChange={handleRowsPerPageChange}>
//               <option value={10}>10</option>
//               <option value={20}>20</option>
//               <option value={30}>30</option>
//               <option value={50}>50</option>
//             </select>
//           </label>
//         </div>

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>POS Code↓</th>
//               <th>Branch Name↓</th>
//               <th>Insurance Company Name↓</th>
//               <th>Invoice Number↓</th>
//               <th>VIP Number↓</th>
//               <th>Status↓</th>
//               <th>Plate↓</th>
//               <th>VIN↓</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedData.length > 0 ? (
//               paginatedData.map((item, index) => (
//                 <tr key={index}>
//                   <td>{item.posCode || "N/A"}</td>
//                   <td>{item.branchName || "N/A"}</td>
//                   <td>{item.insuranceCompanyName || "N/A"}</td>
//                   <td>{item.invoiceNumber || "N/A"}</td>
//                   <td>{item.wipNumber || "N/A"}</td>
//                   <td>{item.status || "N/A"}</td>
//                   <td>{item.plate || "N/A"}</td>
//                   <td>{item.vin || "N/A"}</td>
//                   <td>
//                     <FaEllipsisV />
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">Loading data or no data for this branch...</td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         <div className="pagination-buttons">
//           <button
//             onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//             disabled={currentPage === 1}
//           >
//             ◀
//           </button>

//           {getPaginationButtons().map((page, index) => (
//             <button
//               key={index}
//               className={page === currentPage ? "active" : ""}
//               onClick={() => typeof page === "number" && setCurrentPage(page)}
//               disabled={page === "..."}
//             >
//               {page}
//             </button>
//           ))}

//           <button
//             onClick={() =>
//               setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//             }
//             disabled={currentPage === totalPages}
//           >
//             ▶
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Branch;

import React, { useEffect, useState } from "react";
import { FaEllipsisV } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Branch.css";

const Branch = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const navigate = useNavigate();

  const loggedInUser = localStorage.getItem("userName");

  const userBranchMap = {
    JeddahHarmainUser: "JEDDAH HARMAIN",
    MakkahUser: "MAKKAH",
    YanbuUser: "YANBU",
    TaifUser: "TAIF",
    AbhaUser: "ABHA",
    MadinaManawaraUser: "MADINA MANAWARA",
    NajranUser: "NAJRAN", // Make sure NajranUser is mapped correctly
    TabukUser: "TABUK",
  };

  const userBranchName = userBranchMap[loggedInUser];

  const handleDropdownToggle = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const totalPages = Math.ceil(filteredResults.length / rowsPerPage);

  const paginatedData = filteredResults.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const getPaginationButtons = () => {
    const buttons = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(i);
      }
    } else {
      if (currentPage <= 3) {
        buttons.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        buttons.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        buttons.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return buttons;
  };

  useEffect(() => {
    const fetchSearchData = async () => {
      try {
        const token = localStorage.getItem("apiKey");

        const response = await fetch(
          "http://localhost:5062/api/search?query=123&pageNumber=1&pageSize=5000",
          {
            headers: {
              "Content-Type": "application/json",
              authorizationheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6ImY4NzI1NDkwLWZjYWMtNDEyMi05MjA2LWE1OTFhYjdiMjUwMiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3MzkzMjAzMzcsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.tpYBPBgEGZ7A6_EUilXCjpeYpEJ6Q5Vni5rEyC9Umi8`,
            },
          }
        );

        if (!response.ok) {
          const text = await response.text();
          throw new Error(`Search API fetch failed: ${text}`);
        }

        const data = await response.json();
        console.log("API Data: ", data);

        const allResults = data.results || [];
        setSearchResults(allResults);

        // Filter results based on logged-in user or show all data
        if (userBranchName) {
          const userResults = allResults.filter(
            (item) => item.branchName === userBranchName
          );
          console.log("Filtered user results: ", userResults);
          setFilteredResults(userResults);
        } else {
          setFilteredResults(allResults); // Show all data if no user branch
        }
      } catch (error) {
        console.error("❌ Error fetching search data:", error.message);
      }
    };

    fetchSearchData();
  }, [userBranchName]);

  const handleRowsPerPageChange = (e) => {
    setRowsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="jeddah-container">
      <header className="jeddah-header">
        <h1>
          {userBranchName
            ? `${userBranchName} Branch Data`
            : "All Branches Data"}
        </h1>
        <div className="profile-container">
          <img src="/pic.png" alt="Profile" className="profile-pic" />
          <div className="dropdown-icon" onClick={handleDropdownToggle}>
            ▼
          </div>
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-item">
                👤 {loggedInUser || "Branch User"}
              </div>
              <div className="dropdown-item" onClick={handleLogout}>
                Logout
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="table-container">


        <table className="data-table">
          <thead>
            <tr>
              <th>POS Code↓</th>
              <th>Branch Name↓</th>
              <th>Insurance Company Name↓</th>
              <th>Invoice Number↓</th>
              <th>VIP Number↓</th>
              <th>Status↓</th>
              <th>Plate↓</th>
              <th>VIN↓</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr key={index}>
                  <td>{item.posCode || "N/A"}</td>
                  <td>{item.branchName || "N/A"}</td>
                  <td>{item.insuranceCompanyName || "N/A"}</td>
                  <td>{item.invoiceNumber || "N/A"}</td>
                  <td>{item.wipNumber || "N/A"}</td>
                  <td>{item.status || "N/A"}</td>
                  <td>{item.plate || "N/A"}</td>
                  <td>{item.vin || "N/A"}</td>
                  <td>
                    <FaEllipsisV />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9">Loading data or no data for this branch...</td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="pagination-buttons">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            ◀
          </button>

          {getPaginationButtons().map((page, index) => (
            <button
              key={index}
              className={page === currentPage ? "active" : ""}
              onClick={() => typeof page === "number" && setCurrentPage(page)}
              disabled={page === "..."}>
              {page}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
};

export default Branch;

