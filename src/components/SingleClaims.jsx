
import React, { useState, useEffect, useRef } from "react";
import "./ClaimForm.css";
import { AiOutlineClose } from "react-icons/ai"; // Close icon

const SingleClaim = ({ isEditable, onClose }) => {
    console.log("i am getting hit")
    const [formData, setFormData] = useState({
        claimNumber: '',
        invoiceNumber: '',
        wipNumber: '',
        branchCode: '',
      });
    
      // Prefill formData when selectedClaim is available
      useEffect(() => {
        if (selectedClaim) {
          setFormData({
            claimNumber: selectedClaim.claimNumber || '',
            invoiceNumber: selectedClaim.invoiceNumber || '',
            wipNumber: selectedClaim.wipNumber || '',
            branchCode: selectedClaim.branchCode || '',
          });
        }
      }, [selectedClaim]);
    
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Saved locally:', formData);
        onClose(); // close modal after save
      };
      
  return (
  
    <div>
        <h2>{isEditable ? 'Edit Claim' : 'View Claim'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="claimNumber"
          placeholder="Claim Number"
          value={formData.claimNumber}
          onChange={handleChange}
          disabled={!isEditable}
        />
        <input
          type="text"
          name="invoiceNumber"
          placeholder="Invoice Number"
          value={formData.invoiceNumber}
          onChange={handleChange}
          disabled={!isEditable}
        />
        <input
          type="text"
          name="wipNumber"
          placeholder="WIP Number"
          value={formData.wipNumber}
          onChange={handleChange}
          disabled={!isEditable}
        />
        <input
          type="text"
          name="branchCode"
          placeholder="Branch Code"
          value={formData.branchCode}
          onChange={handleChange}
          disabled={!isEditable}
        />
        <div style={{ marginTop: '10px' }}>
          {isEditable && <button type="submit">Save</button>}
          <button type="button" onClick={onClose} style={{ marginLeft: '10px' }}>
            {isEditable ? 'Cancel' : 'Close'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SingleClaim;

