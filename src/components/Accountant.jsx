import React, { useRef, useState, useEffect } from "react";
import "./Accountant.css";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Modal from "./Modal";
import ClaimForm from "./ClaimForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [claimsData, setClaimsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredClaims, setFilteredClaims] = useState([]);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditable, setIsEditable] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [isSingleUploadModalOpen, setIsSingleUploadModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState(1);
  const [createdClaim, setCreatedClaim] = useState(null);

  const Token = localStorage.getItem('apiKey');
  // console.log("Token==>",Token)
  const fetchData = async () => {
    try {
      const response = await fetch(
        `http://localhost:5062/api/Claims/claims?pageSize=7500&pageNumber=1`,
        {
          method: "GET",
          headers: {
            authorizationheader:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
            // 'authorizationheader': `Bearer ${Token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        console.error("API Error:", await response.text());
        return;
      }

      const data = await response.json();

      setClaimsData(data.claims || []);
      setFilteredClaims(data.claims || []);
      setTotalPages(data.totalPages);
      console.log("Fetched Claims Data:", data); // Log the fetched data here
    } catch (error) {
      console.error("Error fetching claims:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const total = Math.ceil(filteredClaims.length / rowsPerPage);
    setTotalPages(total);
    if (currentPage > total) {
      setCurrentPage(1);
    }

  }, [currentPage, filteredClaims, rowsPerPage]);


  useEffect(() => {
    let tempFiltered = claimsData;

    if (searchQuery.trim() !== "") {
      tempFiltered = claimsData.filter((claim) =>
        Object.values(claim).some((value) =>
          value?.toString().toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    setFilteredClaims(tempFiltered);
    setCurrentPage(1);
    setTotalPages(Math.ceil(tempFiltered.length / rowsPerPage));
  }, [searchQuery, claimsData]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleBulkUploadClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => setSelectedFile(e.target.files[0] || null);

  const handleSubmit = async () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append("file", selectedFile);

      try {
        const response = await fetch(
          "http://localhost:5062/api/Claims/upload?uploadId=43",
          {
            method: "POST",
            headers: {
              authorizationheader:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8",
            },
            body: formData,
          }
        );

        if (response.ok) {
          console.log("Bulk upload successful");
          setSubmitStatus(`File ${selectedFile.name} uploaded successfully!`);
        } else {
          console.error("Bulk upload failed", await response.text());
          setSubmitStatus("Bulk upload failed. Please try again.");
        }
      } catch (error) {
        console.error("Error uploading bulk file:", error);
        setSubmitStatus("Error uploading file. Please try again.");
      }
    } else {
      setSubmitStatus("Please select a file.");
    }
  };

  const openSingleUploadModal = async () => {
    const token = localStorage.getItem("apiKey");



    const newClaim =

    {
      "branchId": 2,
      "posCode": "POS-305",
      "insuranceCompanyId": 3,
      "invoiceNumber": "INV-20250410-005",
      "wipNumber": "WIP-20250410-005",
      "approvalReference": "APR-005",
      "docDate": "2025-04-10T14:00:00.000Z",
      "sar": 16050.25,
      "vin": "VIN-20250410-005",
      "plate": "PLATE-005",
      "fullClaimNumber": "FCN-20250410-005",
      "customerClearanceForm": null,
      "notes": "Test claim 5",
      "status": "Pending",
      "createdBy": "1a293fd8-d5ab-4d27-9e30-3d0d89282e06",
      "createdDate": "2025-04-10T14:00:00.000Z",
      "modifiedBy": "1a293fd8-d5ab-4d27-9e30-3d0d89282e06",
      "modifiedDate": "2025-04-10T14:00:00.000Z"
    }


    try {
      const response = await fetch("http://localhost:5062/api/Claims/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorizationheader:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJBY2NvdW50YW50VXNlciIsImVtYWlsIjoiYWNjb3VudGFudEBjb21wYW55LmNvbSIsImp0aSI6IjE2NTRlZWE3LTg1MDMtNDNjNy1iZjA4LTA0ZWUyZTkwODVkMyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IkFjY291bnRhbnQiLCJleHAiOjE3NDA3NzAwMzQsImlzcyI6Ik1lcmlrIiwiYXVkIjoiTWVyaWsifQ.q1CzG-XHol7ZCAfwKG_mRy8esifOP5oqV_OkRtyGyQ8"
          // "authorizationheader": `${Token}`,
        },
        body: JSON.stringify(newClaim),
      });

      if (response.ok) {
        let data;

        // ✅ Try JSON, fallback to text
        const contentType = response.headers.get("Content-Type");

        if (contentType && contentType.includes("application/json")) {
          data = await response.json();
          console.log("API Data: ", data);
        } else {
          const text = await response.text();
          console.log("Received plain text instead of JSON:", text);
          alert(text);
          // still add newClaim manually
          data = newClaim;
        }

        setClaimsData((prev) => [...prev, data]);
        setFilteredClaims((prev) => [...prev, data]);
        setCreatedClaim(data);
        console.log("✅ Created claim set in state:", data);
        // ✅ Log the updated claims
        console.log("✅ Claim created and stored in state:");
        console.log("🔹 newClaim:", data);
        console.log("🔹 All claimsData:", [...claimsData, data]);  // <-- This will log current + new claim

      } else {
        const errorText = await response.text();
        console.error("Error creating claim:", errorText);
        alert(`Failed to create claim: ${errorText}`);
      }
    } catch (error) {
      console.error("Network error while creating claim:", error);
      alert("Network error while creating claim!");
    }



    // Show modal
    setIsEditable(true);
    setSelectedClaim(null);
    setIsSingleUploadModalOpen(true);
  };



  const openModal = (claim, IsEditable = false) => {
    setSelectedClaim(claim); // Automatically set the claim data inside the modal when opened
    setSelectedBranch({
      branchCode: claim.branchCode,
      posCode: claim.posCode,
      insuranceCompanyCode: claim.insuranceCompanyCode,
      claimNumber: claim.claimNumber,
      invoiceNumber: claim.invoiceNumber,
      wipNumber: claim.wipNumber,
      fullClaimNumber: claim.fullClaimNumber,

    });


    setIsEditable(IsEditable);
    setIsModalOpen(true);
  };


  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedClaim(null);
  };


  const closeSingleUploadModal = () => {
    setIsSingleUploadModalOpen(false);
    setCreatedClaim(null); // ✅ Reset for next use
  };

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleLogout = () => {
    navigate("/login");
    console.log("User logged out");
  };



  return (

    <div className="dashboard-container">

      <header className="header">
        <div className="white-card">
          <div className="Title">Welcome!</div>
          <div className="profile-container" onClick={toggleDropdown}>
            <div className="profile-icon">
              <img src="/pic.png" alt="Profile" />
            </div>
            <div className="dropdown-icon">▼</div>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-item">Account Details</div>
                <div className="dropdown-item" onClick={handleLogout}>
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </header>


      <div className="upload-section">
        <FaCloudUploadAlt size={50} className="upload-icon" />
        <div className="upload-buttons">
          <button className="upload-single" onClick={openSingleUploadModal}>
            Upload Single
          </button>
          <div className="upload-bulk-container" onClick={handleBulkUploadClick}>
            <p>{selectedFile ? `File Selected: ${selectedFile.name}` : ""}</p>
            <button className="upload-bulk">Upload Bulk</button>
          </div>
        </div>
        <button className="submit-button" onClick={handleSubmit}>
          Submit
        </button>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        {submitStatus && <div className="submit-status">{submitStatus}</div>}
      </div>

      <div className="review-section">
        <div className="review-header">
          <div className="review-title">Ready For Review</div>
          <div className="search-container">
            <input
              type="text"
              className="search-bar"
              placeholder="Search Claim here..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="reviewed-button">Reviewed</button>
        </div>

        <table className="review-table">
          <thead>
            <tr>
              <th>#</th>
              <th>BranchCode</th>
              <th>POSCode</th>
              <th>Plate</th>
              <th>InsuranceCompanyCode</th>
              <th>ClaimNumber</th>
              <th>FullClaimNum</th>
              <th>InvoiceNumber</th>
              <th>WIPNum</th>
            </tr>
          </thead>
          <tbody>


            {filteredClaims.length > 0 ? (
              filteredClaims
                .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
                .map((claim, index) => (
                  <tr key={index} onClick={() => openModal(claim)}>
                    <td>{(currentPage - 1) * rowsPerPage + index + 1}</td>
                    <td>{claim.branchCode}</td>
                    <td>{claim.branchId}</td>
                    <td>{claim.posCode}</td>
                    <td>{claim.plate}</td>
                    <td>{claim.insuranceCompanyId}</td>
                    <td>{claim.fullClaimNumber}</td>
                    <td>{claim.invoiceNumber}</td>
                    <td>{claim.wipNumber}</td>
                  </tr>
                ))
            ) : (
              <tr>
                <td colSpan="8">No data available</td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="pagination">
          <button
            className="page-button"
            onClick={() => handlePageChange(currentPage - 1)}

          >
            Previous
          </button>


          {currentPage > 3 && (
            <button className="page-button" onClick={() => handlePageChange(1)}>
              1
            </button>
          )}
          {currentPage > 4 && <span className="dots">...</span>}

          {Array.from({ length: 5 }, (_, i) => currentPage + i - 1)
            .filter((page) => page > 0 && page <= totalPages)
            .map((page) => (
              <button
                key={page}
                className={`page-button ${currentPage === page ? "active" : ""}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}

          {currentPage < totalPages - 2 && <span className="dots">...</span>}
          {currentPage < totalPages - 1 && (
            <button className="page-button" onClick={() => handlePageChange(currentPage + 1)}>
              {totalPages}
            </button>
          )}

          <button
            className="page-button"
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next
          </button>

          <span className="show-text">Show</span>
          <select
            className="rows-per-page"
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ClaimForm
          selectedClaim={selectedClaim}
          isEditable={isEditable}
          onClose={closeModal}
        />
      </Modal>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ClaimForm selectedBranch={selectedBranch} isEditable={isEditable} onClose={closeModal} />
      </Modal>


      <Modal isOpen={isSingleUploadModalOpen} onClose={closeSingleUploadModal}>
        <ClaimForm
          selectedClaim={createdClaim} // ✅ Pass new claim here
          isEditable={true}
          onClose={closeSingleUploadModal}
        />
      </Modal>


    </div>
  );

};

export default Dashboard;