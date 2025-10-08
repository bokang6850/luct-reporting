<<<<<<< HEAD
# LUCT Reporting Frontend
A minimal React frontend. To run:
1. cd frontend
2. npm install
3. npm start
Edit src/App.js and components as needed.
=======
LUCT Lecturer Reporting Application
-----------------------------------

Structure:
- backend/  -> Node.js Express API (connect to MySQL/XAMPP)
- frontend/ -> React frontend (Create React App style)

Setup (backend):
1. Import backend/db.sql into your MySQL (e.g. using phpMyAdmin in XAMPP).
2. Copy backend/.env.example to backend/.env and set DB credentials.
3. cd backend
4. npm install
5. npm start

Setup (frontend):
1. cd frontend
2. npm install
3. npm start
4. By default frontend expects backend at http://localhost:4000

Features implemented:
- Lecturer reporting form with fields requested.
- Courses table with total registered.
- Search functionality for reports.
- Export reports to Excel (extra credit).
- Simple auth endpoints (register/login) for demo.

Notes:
- This is a scaffold for the assignment. You can extend user roles (student, lecturer, PRL, PL) and add UI pages as required by the assignment.
>>>>>>> origin/main
