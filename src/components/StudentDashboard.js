import React, { useState, useEffect } from "react";

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [tab, setTab] = useState("available");

  // Mock courses data
  const mockCourses = [
    {
      id: 1,
      faculty_name: "Faculty of ICT",
      course_name: "Web Application Development",
      course_code: "DIWA2110",
      total_registered: 45,
    },
    {
      id: 2,
      faculty_name: "Faculty of Business",
      course_name: "Principles of Marketing",
      course_code: "MKT3101",
      total_registered: 60,
    },
    {
      id: 3,
      faculty_name: "Faculty of Science",
      course_name: "Data Structures",
      course_code: "CS2102",
      total_registered: 50,
    },
  ];

  useEffect(() => {
    // Load mock data instead of API
    setCourses(mockCourses);
  }, []);

  const enroll = (course) => {
    if (!enrolled.find((c) => c.id === course.id)) {
      setEnrolled([...enrolled, course]);
    }
  };

  return (
    <div className="card shadow-sm p-3 border-0">
      <h4 className="text-primary mb-3">🎓 Student Dashboard</h4>

      <div className="mb-3">
        <button
          className={`btn me-2 ${tab === "available" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setTab("available")}
        >
          Available Courses ({courses.length})
        </button>
        <button
          className={`btn ${tab === "enrolled" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setTab("enrolled")}
        >
          My Enrolled Courses ({enrolled.length})
        </button>
      </div>

      {tab === "available" && (
        <div className="row">
          {courses.map((course) => (
            <div key={course.id} className="col-md-6 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5>
                    {course.course_name} <span className="text-muted">({course.course_code})</span>
                  </h5>
                  <p>
                    <strong>Faculty:</strong> {course.faculty_name}
                  </p>
                  <p>
                    <strong>Total Registered:</strong> {course.total_registered}
                  </p>
                  <button className="btn btn-success" onClick={() => enroll(course)}>
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "enrolled" && (
        <div className="row">
          {enrolled.length === 0 ? (
            <p>You haven't enrolled in any course yet.</p>
          ) : (
            enrolled.map((course) => (
              <div key={course.id} className="col-md-6 mb-3">
                <div className="card h-100 shadow-sm border-success">
                  <div className="card-body">
                    <h5>
                      {course.course_name} <span className="text-muted">({course.course_code})</span>
                    </h5>
                    <p>
                      <strong>Faculty:</strong> {course.faculty_name}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
