
import React from "react";
import { FaArrowDown } from "react-icons/fa";
import "./Branches.css";

const BranchesTable = () => {
  const tableData = Array(12).fill({
    branchCode: "",
    posCode: "Regular text column",
    branchName: "Regular text column",
    insuranceCode: "Regular text column",
    insuranceName: "Regular text column",
    invoiceNumber: "",
    wpNumber: "Regular text column"
  });

  return (
    <div className="branches-container">
      <table className="branches-table">
        <thead>
          <tr>
            <th>Branch Code<FaArrowDown/></th>
            <th>POS Code<FaArrowDown/></th>
            <th>Branch Name<FaArrowDown/></th>
            <th>Insurance Company Code<FaArrowDown/></th>
            <th>Insurance Company Name<FaArrowDown/></th>
            <th>Invoice Number<FaArrowDown/></th>
            <th>WP Number<FaArrowDown/></th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, index) => (
            <tr key={index}>
              <td>{row.branchCode}</td>
              <td>{row.posCode}</td>
              <td>{row.branchName}</td>
              <td>{row.insuranceCode}</td>
              <td>{row.insuranceName}</td>
              <td>{row.invoiceNumber}</td>
              <td>{row.wpNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BranchesTable;