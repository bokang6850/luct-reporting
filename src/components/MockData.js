// src/mockData.js
export const mockCourses = [
  { id: 1, name: "Web Application Development", code: "DIWA2110", programId: 1 },
  { id: 2, name: "Principles of Marketing", code: "MKT3101", programId: 2 },
  { id: 3, name: "Database Systems", code: "DBS2105", programId: 1 },
];

export const mockLecturers = [
  { id: 1, name: "John Doe", programId: 1 },
  { id: 2, name: "Jane Smith", programId: 2 },
];

export const mockStudents = [
  { id: 1, name: "Student A", programId: 1 },
  { id: 2, name: "Student B", programId: 2 },
  { id: 3, name: "Student C", programId: 1 },
];

export const mockReports = [
  {
    id: 1,
    course_name: "Web Application Development",
    programId: 1,
    week_of_reporting: "Week 1",
    date_of_lecture: "2025-10-01",
    lecturer_name: "John Doe",
    actual_present: 45,
    venue: "Room 101",
    topic_taught: "React Basics",
  },
  {
    id: 2,
    course_name: "Principles of Marketing",
    programId: 2,
    week_of_reporting: "Week 2",
    date_of_lecture: "2025-10-02",
    lecturer_name: "Jane Smith",
    actual_present: 60,
    venue: "Room 202",
    topic_taught: "Digital Marketing",
  },
];
