require('dotenv').config(); // load .env variables
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const ExcelJS = require('exceljs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

// ===== In-Memory Storage (instead of PostgreSQL) =====
let users = [
  { id: 1, name: "Admin User", email: "admin@example.com", password: "1234", role: "admin" },
  { id: 2, name: "Lecturer One", email: "lecturer@example.com", password: "1234", role: "lecturer" },
  { id: 3, name: "Student One", email: "student@example.com", password: "1234", role: "student" },
];

let courses = [];
let lectureReports = [];

// ===== Auth Route =====
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  const user = users.find(u => u.email === email && u.password === password && u.role === role);
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  res.json(user);
});

// ===== Courses Routes =====
app.post('/api/courses', (req, res) => {
  const { faculty_name, class_name, course_name, course_code, total_registered } = req.body;
  const newCourse = {
    id: courses.length + 1,
    faculty_name,
    class_name,
    course_name,
    course_code,
    total_registered: total_registered || 0
  };
  courses.push(newCourse);
  res.json(newCourse);
});

app.get('/api/courses', (req, res) => {
  res.json(courses);
});

// ===== Lecture Reports Routes =====
app.post('/api/lectures', (req, res) => {
  const newReport = {
    id: lectureReports.length + 1,
    ...req.body,
    created_at: new Date().toISOString()
  };
  lectureReports.push(newReport);
  res.json(newReport);
});

app.get('/api/lectures', (req, res) => {
  const q = req.query.q?.toLowerCase() || '';
  const filtered = lectureReports.filter(r =>
    r.topic_taught?.toLowerCase().includes(q) ||
    r.lecturer_name?.toLowerCase().includes(q) ||
    r.course_name?.toLowerCase().includes(q)
  );
  res.json(filtered);
});

// ===== Export Excel =====
app.get('/api/lectures/export/excel', async (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Lecture Reports');

  sheet.addRow([
    'ID','Faculty','Class','Course Name','Course Code','Week','Date of Lecture',
    'Lecturer','Actual Present','Total Registered','Venue','Scheduled Time',
    'Topic','Learning Outcomes','Recommendations','Created At'
  ]);

  lectureReports.forEach(r => {
    sheet.addRow([
      r.id, r.faculty_name, r.class_name, r.course_name, r.course_code,
      r.week_of_reporting, r.date_of_lecture, r.lecturer_name, r.actual_present,
      r.total_registered, r.venue, r.scheduled_time, r.topic_taught,
      r.learning_outcomes, r.lecturer_recommendations, r.created_at
    ]);
  });

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="lecture_reports.xlsx"');

  await workbook.xlsx.write(res);
  res.end();
});

// ===== Start Server =====
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
