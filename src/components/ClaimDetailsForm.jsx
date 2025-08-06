
import React, { useState } from "react";
import "./ClaimDetailsForm.css";

const ClaimForm = () => {
  const [formData, setFormData] = useState({
    branchCode: "127",
    posCode: "6D",
    branchName: "ABHA",
    insuranceCompanyCode: "N000008",
    insuranceCompanyName: "Al-cooperative insurance Co.",
    invoiceNumber: "512701288",
    wipNumber: "B-27087",
    approvalReference: "",
    docDate: "",
    sar: "25751.20",
    vin: "MALC741C1PM372293",
    plate: "1627GXR",
    fullClaimNumber: "",
    customerClearanceForm: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    console.log("Submitted Form Data:", formData);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Branch Code</label>
          <input type="text" value={formData.branchCode} readOnly />
        </div>
        <div className="form-group">
          <label>POS Code</label>
          <input type="text" value={formData.posCode} readOnly />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Branch Name</label>
          <input type="text" value={formData.branchName} readOnly />
        </div>
        <div className="form-group">
          <label>Insurance Company</label>
          <input type="text" value={formData.insuranceCompanyCode} readOnly />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Insurance Company</label>
          <input type="text" value={formData.insuranceCompanyName} readOnly />
        </div>
        <div className="form-group">
          <label>Invoice Number</label>
          <input type="text" value={formData.invoiceNumber} readOnly />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>WIP Number</label>
          <input type="text" value={formData.wipNumber} readOnly />
        </div>
        <div className="form-group">
          <label>Approval/Reference</label>
          <input
            type="text"
            name="approvalReference"
            value={formData.approvalReference}
            onChange={handleInputChange}
            placeholder="Enter approval/reference"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>DOC Date</label>
          <input
            type="text"
            name="docDate"
            value={formData.docDate}
            onChange={handleInputChange}
            placeholder="Enter DOC date"
          />
        </div>
        <div className="form-group">
          <label>SAR</label>
          <input type="text" value={formData.sar} readOnly />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>VIN #</label>
          <input type="text" value={formData.vin} readOnly />
        </div>
        <div className="form-group">
          <label>Plate #</label>
          <input type="text" value={formData.plate} readOnly />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Full Claim Number</label>
          <input
            type="text"
            name="fullClaimNumber"
            value={formData.fullClaimNumber}
            onChange={handleInputChange}
            placeholder="Enter full claim number"
          />
        </div>
        <div className="form-group">
          <label>Customer Clearance Form</label>
          <input
            type="text"
            name="customerClearanceForm"
            value={formData.customerClearanceForm}
            onChange={handleInputChange}
            placeholder="Enter customer clearance form"
          />
        </div>
      </div>

      <div className="button-container">
        <button type="submit" className="submit-button">Submit</button>
      </div>
    </form>
  );
};

export default ClaimForm;
