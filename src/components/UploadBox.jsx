import React from "react";

const UploadBox = ({ label }) => {
  return (
    <div className="upload-box">
      <label>{label}</label>
      <div className="upload-area">Upload File</div>
    </div>
  );
};

export default UploadBox;
