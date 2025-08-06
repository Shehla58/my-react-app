
import React from "react";
import "./TimeTracking.css";

const TimeTrackingTable = () => {
  const tableData = [
    { date: "25-01-2023", timeIn: "09:46 AM", status: "green", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "10:06 AM", status: "red", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "09:46 AM", status: "green", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "09:46 AM", status: "green", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "10:06 AM", status: "red", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "09:46 AM", status: "green", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "11:00 AM", status: "red", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "09:46 AM", status: "green", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
    { date: "25-01-2023", timeIn: "10:56 AM", status: "red", timeOut: "07:46 PM", workingHours: "8 Hrs 40 Mins 56 Secs" },
  ];

  return (
    <div className="time-tracking-container">
      <table className="time-tracking-table">
        <thead>
          <tr>
            <th>Date ⬍</th>
            <th>Time In ⬍</th>
            <th>Time Out ⬍</th>
            <th>Working Hours ⬍</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, index) => (
            <tr key={index}>
              <td>{row.date}</td>
              <td>
                <span className={`status-dot ${row.status}`}></span> {row.timeIn}
              </td>
              <td>{row.timeOut}</td>
              <td>{row.workingHours}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
    </div>
  );
};

export default TimeTrackingTable;
