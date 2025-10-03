// src/components/PRLDashboard.js
import React, { useState, useEffect } from "react";
import { mockCourses, mockLecturers, mockStudents, mockReports } from "../mockData";

export default function PRLDashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [students, setStudents] = useState([]);
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user?.programId) return;

    // Filter data based on PRL's program
    const prlProgramId = user.programId;
    setCourses(mockCourses.filter(c => c.programId === prlProgramId));
    setLecturers(mockLecturers.filter(l => l.programId === prlProgramId));
    setStudents(mockStudents.filter(s => s.programId === prlProgramId));
    setReports(mockReports.filter(r => r.programId === prlProgramId));
  }, [user]);

  const handleSearch = () => {
    const prlProgramId = user.programId;
    const filtered = mockReports
      .filter(r => r.programId === prlProgramId)
      .filter(
        r =>
          r.course_name.toLowerCase().includes(search.toLowerCase()) ||
          r.lecturer_name.toLowerCase().includes(search.toLowerCase()) ||
          r.topic_taught.toLowerCase().includes(search.toLowerCase())
      );
    setReports(filtered);
  };

  const handleExport = () => {
    const headers = ["ID", "Course", "Week", "Date", "Lecturer", "Present", "Venue", "Topic"];
    const rows = reports.map(r => [
      r.id,
      r.course_name,
      r.week_of_reporting,
      r.date_of_lecture,
      r.lecturer_name,
      r.actual_present,
      r.venue,
      r.topic_taught,
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "prl_reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <h2 className="mb-4">👑 Programme Leader Dashboard</h2>

      {/* Quick Stats */}
      <div className="quick-stats mb-4 d-flex gap-3">
        <div className="card p-3 text-center flex-fill shadow-sm">
          <h3>{courses.length}</h3>
          <p>Total Courses</p>
        </div>
        <div className="card p-3 text-center flex-fill shadow-sm">
          <h3>{lecturers.length}</h3>
          <p>Total Lecturers</p>
        </div>
        <div className="card p-3 text-center flex-fill shadow-sm">
          <h3>{students.length}</h3>
          <p>Total Students</p>
        </div>
        <div className="card p-3 text-center flex-fill shadow-sm">
          <h3>{reports.length}</h3>
          <p>Total Lecture Reports</p>
        </div>
      </div>

      {/* Search & Export */}
      <div className="d-flex justify-content-between mb-3">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search reports..."
          style={{ width: "300px" }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div>
          <button className="btn btn-primary me-2" onClick={handleSearch}>
            Search
          </button>
          <button className="btn btn-success" onClick={handleExport}>
            Export CSV
          </button>
        </div>
      </div>

      {/* Reports Table */}
      <div style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Course</th>
              <th>Week</th>
              <th>Date</th>
              <th>Lecturer</th>
              <th>Present</th>
              <th>Venue</th>
              <th>Topic</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.course_name}</td>
                <td>{r.week_of_reporting}</td>
                <td>{r.date_of_lecture}</td>
                <td>{r.lecturer_name}</td>
                <td>{r.actual_present}</td>
                <td>{r.venue}</td>
                <td>{r.topic_taught}</td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center">
                  No reports found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
