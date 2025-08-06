
import React from "react";
// import "./InputField.css";

const InputField = ({ label, value }) => {
  return (
    <div className="input-field">
      <label>{label}</label>
      <input type="text" value={value} readOnly />
    </div>
  );
};

export default InputField;
