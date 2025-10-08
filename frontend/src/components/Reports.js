import React, { useEffect, useState } from "react";

function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");

  // Mock data for lecture reports (10 entries)
  const mockReports = [
    { id: 1, course_name: "Web Application Development", week_of_reporting: "Week 1", date_of_lecture: "2025-10-01", lecturer_name: "John Doe", actual_present: 45, venue: "Room 101", topic_taught: "React Basics" },
    { id: 2, course_name: "Principles of Marketing", week_of_reporting: "Week 2", date_of_lecture: "2025-10-02", lecturer_name: "Jane Smith", actual_present: 60, venue: "Room 202", topic_taught: "Digital Marketing" },
    { id: 3, course_name: "Database Systems", week_of_reporting: "Week 1", date_of_lecture: "2025-10-03", lecturer_name: "Alice Johnson", actual_present: 50, venue: "Room 303", topic_taught: "SQL Queries" },
    { id: 4, course_name: "Networking Fundamentals", week_of_reporting: "Week 2", date_of_lecture: "2025-10-04", lecturer_name: "Bob Brown", actual_present: 40, venue: "Room 404", topic_taught: "OSI Model" },
    { id: 5, course_name: "Software Engineering", week_of_reporting: "Week 3", date_of_lecture: "2025-10-05", lecturer_name: "Carol White", actual_present: 55, venue: "Room 505", topic_taught: "UML Diagrams" },
    { id: 6, course_name: "Artificial Intelligence", week_of_reporting: "Week 1", date_of_lecture: "2025-10-06", lecturer_name: "David Green", actual_present: 35, venue: "Room 606", topic_taught: "Machine Learning Basics" },
    { id: 7, course_name: "Human-Computer Interaction", week_of_reporting: "Week 2", date_of_lecture: "2025-10-07", lecturer_name: "Eve Black", actual_present: 48, venue: "Room 707", topic_taught: "UX Principles" },
    { id: 8, course_name: "Operating Systems", week_of_reporting: "Week 1", date_of_lecture: "2025-10-08", lecturer_name: "Frank Blue", actual_present: 42, venue: "Room 808", topic_taught: "Processes & Threads" },
    { id: 9, course_name: "Cybersecurity Basics", week_of_reporting: "Week 3", date_of_lecture: "2025-10-09", lecturer_name: "Grace Red", actual_present: 38, venue: "Room 909", topic_taught: "Network Security" },
    { id: 10, course_name: "Cloud Computing", week_of_reporting: "Week 2", date_of_lecture: "2025-10-10", lecturer_name: "Henry Yellow", actual_present: 50, venue: "Room 1010", topic_taught: "AWS Introduction" },
  ];

  const fetchReports = () => {
    // Filter mock data by search term
    const filtered = mockReports.filter(
      (r) =>
        r.course_name.toLowerCase().includes(search.toLowerCase()) ||
        r.lecturer_name.toLowerCase().includes(search.toLowerCase()) ||
        r.topic_taught.toLowerCase().includes(search.toLowerCase())
    );
    setReports(filtered);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleSearch = () => fetchReports();

  const handleExport = () => {
    const headers = ["ID", "Course", "Week", "Date", "Lecturer", "Present", "Venue", "Topic"];
    const rows = reports.map((r) => [
      r.id,
      r.course_name,
      r.week_of_reporting,
      r.date_of_lecture,
      r.lecturer_name,
      r.actual_present,
      r.venue,
      r.topic_taught,
    ]);

    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "lecture_reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card shadow-sm p-3 border-0">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="text-primary">📊 Lecture Reports</h4>
        <div>
          <input
            type="text"
            placeholder="Search..."
            className="form-control d-inline-block me-2"
            style={{ width: "200px" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary me-2" onClick={handleSearch}>
            Search
          </button>
          <button className="btn btn-success" onClick={handleExport}>
            Export CSV
          </button>
        </div>
      </div>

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
            {reports.map((r) => (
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

export default Reports;
