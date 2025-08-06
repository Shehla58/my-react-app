
import React, { useState, useEffect, useRef } from "react";
import "./ClaimForm.css";
import { AiOutlineClose } from "react-icons/ai";
import { FiUpload } from "react-icons/fi";

const ClaimForm = ({
  selectedBranch,
  isEditable = false,
  selectedApplication,
  selectedClaim,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    branchCode: "",
    posCode: "",
    branchName: "",
    insuranceCompanyCode: "",
    insuranceCompanyName: "",
    invoiceNumber: "",
    wipNumber: "",
    fullClaimNumber: "",
    approvalForm: "",
    customerClearanceForm: "",
  });

  const formRef = useRef(null);
  const approvalInputRef = useRef(null);
  const clearanceInputRef = useRef(null);

  useEffect(() => {
    const claim = selectedClaim || selectedBranch || selectedApplication;
    if (claim) {
      setFormData({
        branchCode: claim.branchCode || "",
        posCode: claim.posCode || "",
        branchName: claim.branchName || "",
        insuranceCompanyCode: claim.insuranceCompanyCode || "",
        insuranceCompanyName: claim.insuranceCompanyName || "",
        invoiceNumber: claim.invoiceNumber || "",
        wipNumber: claim.wipNumber || "",
        fullClaimNumber: claim.fullClaimNumber || "",
        approvalForm: claim.approvalForm || "",
        customerClearanceForm: claim.customerClearanceForm || "",
      });
    }
  }, [selectedClaim, selectedBranch, selectedApplication]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newClaim = {
      branchCode: formData.branchCode,
      posCode: formData.posCode,
      insuranceCompanyCode: formData.insuranceCompanyCode,
      claimNumber: formData.fullClaimNumber,
      invoiceNumber: formData.invoiceNumber,
      wipNumber: formData.wipNumber,
    };

    console.log("Submitting Claim Data:", newClaim);

    // TODO: Add your API call here

    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="form-container" ref={formRef}>
        <AiOutlineClose className="close-icon" onClick={onClose} />
        <div className="form-box">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Branch Code</label>
                <input
                  type="text"
                  name="branchCode"
                  value={formData.branchCode}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>POS Code</label>
                <input
                  type="text"
                  name="posCode"
                  value={formData.posCode}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Branch Name</label>
                <input
                  type="text"
                  name="branchName"
                  value={formData.branchName}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Insurance Company Code</label>
                <input
                  type="text"
                  name="insuranceCompanyCode"
                  value={formData.insuranceCompanyCode}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Insurance Company Name</label>
                <input
                  type="text"
                  name="insuranceCompanyName"
                  value={formData.insuranceCompanyName}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Invoice Number</label>
                <input
                  type="text"
                  name="invoiceNumber"
                  value={formData.invoiceNumber}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>WIP Number</label>
                <input
                  type="text"
                  name="wipNumber"
                  value={formData.wipNumber}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Full Claim Number</label>
                <input
                  type="text"
                  name="fullClaimNumber"
                  value={formData.fullClaimNumber}
                  disabled={!isEditable}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group upload-group">
                <label>Approval Form</label>
                <div className="upload-field">
                  <input
                    type="file"
                    ref={approvalInputRef}
                    id="approvalForm"
                    name="approvalForm"
                    disabled={!isEditable}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        console.log("Approval Form File:", file);
                        setFormData((prev) => ({
                          ...prev,
                          approvalForm: file.name,
                        }));
                      }
                    }}
                  />
                  <input
                    type="text"
                    name="approvalForm"
                    value={formData.approvalForm}
                    readOnly
                    placeholder=""
                  />
                  <span
                    className="upload-icon"
                    onClick={() => isEditable && approvalInputRef.current.click()}
                  >
                    <FiUpload />
                  </span>
                </div>
              </div>

              <div className="form-group upload-group">
                <label>Customer Clearance Form</label>
                <div className="upload-field">
                  <input
                    type="file"
                    ref={clearanceInputRef}
                    id="customerClearanceForm"
                    name="customerClearanceForm"
                    disabled={!isEditable}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        console.log("Customer Clearance Form File:", file);
                        setFormData((prev) => ({
                          ...prev,
                          customerClearanceForm: file.name,
                        }));
                      }
                    }}
                  />
                  <input
                    type="text"
                    name="customerClearanceForm"
                    value={formData.customerClearanceForm}
                    readOnly
                    placeholder=""
                  />
                  <span
                    className="upload-icon"
                    onClick={() => isEditable && clearanceInputRef.current.click()}
                  >
                    <FiUpload />
                  </span>
                </div>
              </div>
            </div>

            <div className="button-group">
              <button type="submit" className="submit-btn" disabled={!isEditable}>
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClaimForm;
