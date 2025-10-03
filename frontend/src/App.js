import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import LecturerForm from "./components/LecturerForm";
import Reports from "./components/Reports";
import Login from "./components/login";
import StudentDashboard from "./components/StudentDashboard";

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [courses, setCourses] = useState([]);

  // Mock courses data
  const mockCourses = [
    {
      id: 1,
      faculty_name: "Faculty of ICT",
      class_name: "BIT Year 2",
      course_name: "Web Application Development",
      course_code: "DIWA2110",
      total_registered: 45,
    },
    {
      id: 2,
      faculty_name: "Faculty of Business",
      class_name: "BBA Year 3",
      course_name: "Principles of Marketing",
      course_code: "MKT3101",
      total_registered: 60,
    },
    {
      id: 3,
      faculty_name: "Faculty of Science",
      class_name: "CS Year 2",
      course_name: "Data Structures",
      course_code: "CS2102",
      total_registered: 50,
    },
  ];

  useEffect(() => {
    // Load mock courses if user is lecturer, PL, or PRL
    if (user && ["lecturer", "PL", "PRL"].includes(user.role)) {
      setCourses(mockCourses);
    }
  }, [user]);

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  if (!user) return <Login onLogin={handleLogin} />;

  return (
    <div className="container mt-4">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="d-flex justify-content-between align-items-center my-3">
        <h4>
          👋 Welcome, <span className="text-primary">{user.name || user.email}</span>!
        </h4>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="row">
        {/* Student dashboard */}
        {user.role === "student" && (
          <div className="col-12">
            <StudentDashboard />
          </div>
        )}

        {/* Lecturer, PL, PRL dashboard */}
        {["lecturer", "PL", "PRL"].includes(user.role) && (
          <>
            <div className="col-md-6 mb-3">
              <LecturerForm courses={courses} onSaved={() => {}} />
            </div>

            <div className="col-md-6 mb-3">
              <Reports offline={true} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
