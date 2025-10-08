// src/components/Api.js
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
];

let mockLectures = [
  {
    id: 1,
    course_id: 1,
    course_name: "Web Application Development",
    week_of_reporting: "Week 1",
    date_of_lecture: "2025-10-01",
    lecturer_name: "John Doe",
    actual_present: 40,
    venue: "Room 101",
    scheduled_time: "09:00",
    topic_taught: "React Basics",
    learning_outcomes: "Understand React components",
    lecturer_recommendations: "Practice exercises",
  },
];

const Api = {
  login: (email, password, role) =>
    new Promise((resolve, reject) => {
      // Simple mock authentication
      if (email && password) {
        resolve({
          data: { name: email.split("@")[0], email, role },
        });
      } else {
        reject({ response: { data: { error: "Invalid credentials" } } });
      }
    }),

  getCourses: () =>
    new Promise((resolve) => {
      setTimeout(() => resolve({ data: mockCourses }), 500);
    }),

  createCourse: (course) =>
    new Promise((resolve) => {
      const newCourse = { ...course, id: mockCourses.length + 1 };
      mockCourses.push(newCourse);
      resolve({ data: newCourse });
    }),

  createLecture: (lecture) =>
    new Promise((resolve) => {
      const newLecture = { ...lecture, id: mockLectures.length + 1 };
      const course = mockCourses.find((c) => c.id === lecture.course_id);
      if (course) newLecture.course_name = course.course_name;
      mockLectures.push(newLecture);
      resolve({ data: newLecture });
    }),

  getLectures: (q = "") =>
    new Promise((resolve) => {
      const filtered = mockLectures.filter(
        (r) =>
          r.topic_taught.toLowerCase().includes(q.toLowerCase()) ||
          r.lecturer_name.toLowerCase().includes(q.toLowerCase()) ||
          r.course_name.toLowerCase().includes(q.toLowerCase())
      );
      resolve({ data: filtered });
    }),

  exportExcel: () =>
    new Promise((resolve) => {
      alert("Export disabled in offline mode.");
      resolve({ data: null });
    }),
};

export default Api;
