// PLDashboard.js
import React, { useState, useEffect } from "react";
import "./PLDashboard.css";

export default function PLDashboard() {
  const [reports, setReports] = useState([]);

  const mockReports = [
    { id: 1, program: "ICT", course_name: "Web Application Development", lecturer_name: "John Doe", week_of_reporting: "Week 1", actual_present: 45 },
    { id: 2, program: "Business", course_name: "Principles of Marketing", lecturer_name: "Jane Smith", week_of_reporting: "Week 2", actual_present: 60 },
    { id: 3, program: "ICT", course_name: "Database Systems", lecturer_name: "Paul Adams", week_of_reporting: "Week 1", actual_present: 50 },
  ];

  useEffect(() => {
    setReports(mockReports);
  }, []);

  return (
    <div className="dashboard">
      <h2>👑 Programme Leader Dashboard</h2>
      <p>Total Reports: {reports.length}</p>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Program</th>
            <th>Course</th>
            <th>Lecturer</th>
            <th>Week</th>
            <th>Present</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.program}</td>
              <td>{r.course_name}</td>
              <td>{r.lecturer_name}</td>
              <td>{r.week_of_reporting}</td>
              <td>{r.actual_present}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
