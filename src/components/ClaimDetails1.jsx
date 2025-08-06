
import React, { useState, useRef } from "react";
import "./ClaimDetails1.css";
import InputField from "./InputField";
import { MdCloudUpload } from "react-icons/md";

const uploadId = 43; // Upload ID for API request

const FormComponent = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  // Function to handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadStatus(`Selected file: ${file.name}`);

      // ✅ Log file details and Upload ID in Console
      console.log("📂 File Selected:");
      console.log("Upload ID:", uploadId);
      console.log("File Name:", file.name);
      console.log("File Type:", file.type);
      console.log("File Size:", file.size, "bytes");
    } else {
      setUploadStatus("No file selected");
    }
  };

  // Function to handle file upload
  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus("Please select a file before uploading.");
      console.warn("⚠ No file selected for upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    const apiUrl = `http://52.14.251.120/api/Claims/upload?uploadId=${uploadId}`;

    // ✅ Log upload details before sending request
    console.log("🚀 Uploading file...",selectedFile);
    console.log("Upload ID:", uploadId);
    console.log("File Name:", selectedFile.name);

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          // Authorization: "Bearer YOUR_ACCESS_TOKEN", // Add token if required
          authorizationheader:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
              "Content-Type": "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        setUploadStatus(`✅ File "${selectedFile.name}" uploaded successfully!`);
        console.log(`✅ File uploaded successfully: ${selectedFile.name}`);
        console.log("📌 Upload ID:", uploadId);
      } else {
        const errorText = await response.text();
        setUploadStatus(`❌ Upload failed: ${errorText}`);
        console.error(`❌ Upload failed: ${errorText}`);
      }
    } catch (error) {
      setUploadStatus("❌ Error uploading file. Please try again.");
      console.error("❌ Upload error:", error);
    }
  };

  return (
    <div className="form-container">
      <div className="row">
        <InputField label="Branch Code" value="127" />
        <InputField label="POS Code" value="6D" />
      </div>
      <div className="row">
        <InputField label="Branch Name" value="ABHA" />
        <InputField label="Insurance Company Code" value="N0000008" />
      </div>
      <div className="row">
        <InputField label="Insurance Company Name" value="Al-cooperative insurance Co." />
        <InputField label="Invoice Number" value="512701288" />
      </div>
      <div className="row">
        <InputField label="WIP Number" value="B-27087" />
        <InputField label="Approval/Reference" value="// // //" />
      </div>
      <div className="row">
        <InputField label="DOC Date" value="######" />
        <InputField label="SAR" value="25751.20" />
      </div>
      <div className="row">
        <InputField label="VIN #" value="MALC741CPM372293" />
        <InputField label="Plate #" value="1627GXR" />
      </div>
      <div className="row">
        <InputField label="Full Claim Number" value="CL/1101/MJ/PCL/23/P/24/4318" />
        <div className="upload-box" onClick={() => fileInputRef.current.click()}>
          <label className="upload-label">Customer Clearance Form</label>
          <div className="upload-content">
            <MdCloudUpload className="upload-icon" />
            <span>{selectedFile ? selectedFile.name : "Upload File"}</span>
          </div>
        </div>
        <input type="file" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
      </div>

      {uploadStatus && <div className="upload-status">{uploadStatus}</div>}

      <textarea className="note" placeholder="Write note"></textarea>

      <div className="button-row">
        <button className="submit-btn" onClick={handleUpload}>Submit</button>
        <button className="revision-btn">Revision</button>
      </div>
    </div>
  );
};

export default FormComponent


// import { useState, useRef, useEffect } from "react";
// import "./ClaimDetails1.css";
// import InputField from "./InputField";
// import { MdCloudUpload } from "react-icons/md";

// const uploadId = 43;
// const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."; // Replace with valid token

// const FormComponent = () => {
//   const fileInputRef = useRef(null);
//   const [claimsData, setClaimsData] = useState(null);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [uploadStatus, setUploadStatus] = useState("");

//   useEffect(() => {
//     const fetchClaimsData = async () => {
//       try {
//         const response = await fetch("http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1", {
//           method: "GET",
//           headers: {
//             authorizationheader:
//               "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
//             "Content-Type": "application/json",
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`Failed to fetch claims data. Status: ${response.status}`);
//         }

//         const data = await response.json();
//         setClaimsData(data);
//         console.log("📜 Fetched Claims Data:", data);
//       } catch (error) {
//         console.error("❌ Error fetching claims data:", error);
//       }
//     };

//     fetchClaimsData();
//   }, []);

//   const handleFileChange = (event) => {
//     const file = event.targe//     const formData = new FormData();
//     formData.append("file", selectedFile);

//     const apiUrl = `http://52.14.251.120/api/Claims/upload?uploadId=${uploadId}`;
//     console.log("🚀 Uploading file...", selectedFile);

//     try {
//       const response = await fetch(apiUrl, {
//         method: "POST",
//         headers: {
//           authorizationheader:
//             "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
//           "Content-Type": "application/json",
//         },
//         body: formData,
//       });

//       if (response.ok) {
//         setUploadStatus(`✅ File "${selectedFile.name}" uploaded successfully!`);
//       } else {
//         const errorText = await response.text();
//         setUploadStatus(`❌ Upload failed: ${errorText}`);
//       }
//     } catch (error) {
//       setUploadStatus("❌ Error uploading file. Please try again.");
//       console.error("❌ Upload error:", error);
//     }
//   };

//   return (
//     <div className="form-container">
//       {claimsData?.claims?.length > 0 ? (
//         claimsData.claims.map((claim, index) => (
//           <div className="row" key={index}>
//             {Object.entries(claim).map(([key, value]) => (
//               <InputField key={key} label={key} value={value?.toString() || "N/A"} />
//             ))}
//           </div>
//         ))
//       ) : (
//         <p>Loading claims data...</p>
//       )}

//       <div className="upload-box" onClick={() => fileInputRef.current.click()}>
//         <label className="upload-label">Customer Clearance Form</label>
//         <div className="upload-content">
//           <MdCloudUpload className="upload-icon" />
//           <span>{selectedFile ? selectedFile.name : "Upload File"}</span>
//         </div>
//       </div>
//       <input type="file" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
//       {uploadStatus && <div className="upload-status">{uploadStatus}</div>}

//       <textarea className="note" placeholder="Write note"></textarea>
//       <div className="button-row">
//         <button className="submit-btn" onClick={handleUpload}>Submit</button>
//         <button className="revision-btn">Revision</button>
//       </div>
//     </div>
//   );
// };

// export default FormComponent;t.files[0];
//     if (file) {
//       setSelectedFile(file);
//       setUploadStatus(`Selected file: ${file.name}`);
//       console.log("📂 File Selected:", file);
//     } else {
//       setUploadStatus("No file selected");
//     }
//   };

//   const handleUpload = async () => {
//     if (!selectedFile) {
//       setUploadStatus("Please select a file before uploading.");
//       console.warn("⚠ No file selected for upload.");
//       return;
//     }




// import { useState, useRef, useEffect } from "react";
// import "./ClaimDetails1.css";
// import InputField from "./InputField";
// import { MdCloudUpload } from "react-icons/md";

// const uploadId = 43;
// const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8"; // Replace with a valid token

// const FormComponent = () => {
//   const fileInputRef = useRef(null);
//   const [claimsData, setClaimsData] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [uploadStatus, setUploadStatus] = useState("");

//   useEffect(() => {
//     const fetchClaimsData = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5062/api/Claims/claims?pageSize=20&pageNumber=1",
//           {
//             method: "GET",
//             headers: {
//               authorizationheader:
//                 "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error(`Failed to fetch claims data. Status: ${response.status}`);
//         }

//         const data = await response.json();

//         console.log("✅ Full API Response:", data);

//         const filteredClaims =
//           data.claims?.map((claim) => ({
//             claimId: claim.claimId || "N/A",
//             policyNumber: claim.policyNumber || "N/A",
//             claimAmount: claim.claimAmount || "N/A",
//             status: claim.status || "Pending",
//             claimantName: claim.claimantName || "N/A",
//           })) || [];

//         console.log("✅ Filtered Claims Data:", filteredClaims);
//         setClaimsData(filteredClaims);
//       } catch (error) {
//         console.error("❌ Error fetching claims data:", error);
//       }
//     };

//     fetchClaimsData();
//   }, []);

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setSelectedFile(file);
//       setUploadStatus(`Selected file: ${file.name}`);

//       // ✅ Log selected file in console before uploading
//       console.log("📂 Selected File Details:", {
//         fileName: file.name,
//         fileSize: `${(file.size / 1024).toFixed(2)} KB`,
//         fileType: file.type,
//         lastModified: new Date(file.lastModified).toLocaleString(),
//       });
//     } else {
//       setUploadStatus("No file selected");
//     }
//   };

//   const handleUpload = async () => {
//     if (!selectedFile) {
//       setUploadStatus("Please select a file before uploading.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", selectedFile);

//     try {
//       const response = await fetch(
//         `http://52.14.251.120/api/Claims/upload?uploadId=${uploadId}`,
//         {
//           method: "POST",
//           headers: {
//             authorizationheader:
//               "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
//             "Content-Type": "application/json",
//           },
//           body: formData,
//         }
//       );

//       if (response.ok) {
//         setUploadStatus(`✅ File "${selectedFile.name}" uploaded successfully!`);

//         // ✅ Log uploaded file details in console
//         console.log("✅ Uploaded File Details:", {
//           uploadId,
//           fileName: selectedFile.name,
//           fileSize: `${(selectedFile.size / 1024).toFixed(2)} KB`,
//           fileType: selectedFile.type,
//         });
//       } else {
//         const errorText = await response.text();
//         setUploadStatus(`❌ Upload failed: ${errorText}`);
//       }
//     } catch (error) {
//       setUploadStatus("❌ Error uploading file. Please try again.");
//     }
//   };

//   return (
//     <div className="form-container">
//       {claimsData.length > 0 ? (
//         claimsData.map((claim, index) => (
//           <div className="row" key={index}>
//             {Object.entries(claim).map(([key, value]) => (
//               <InputField key={key} label={key} value={value} />
//             ))}
//           </div>
//         ))
//       ) : (
//         <p>Loading claims data...</p>
//       )}

//       <div className="upload-box" onClick={() => fileInputRef.current.click()}>
//         <label className="upload-label">Customer Clearance Form</label>
//         <div className="upload-content">
//           <MdCloudUpload className="upload-icon" />
//           <span>{selectedFile ? selectedFile.name : "Upload File"}</span>
//         </div>
//       </div>
//       <input type="file" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
//       {uploadStatus && <div className="upload-status">{uploadStatus}</div>}

//       <textarea className="note" placeholder="Write note"></textarea>
//       <div className="button-row">
//         <button className="submit-btn" onClick={handleUpload}>Submit</button>
//         <button className="revision-btn">Revision</button>
//       </div>
//     </div>
//   );
// };

// export default FormComponent;
