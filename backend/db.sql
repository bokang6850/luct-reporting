
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  faculty_name VARCHAR(255),
  class_name VARCHAR(255),
  course_name VARCHAR(255),
  course_code VARCHAR(100),
  total_registered INT DEFAULT 0
);

-- Lecture reports table
CREATE TABLE IF NOT EXISTS lecture_reports (
  id SERIAL PRIMARY KEY,
  course_id INT,
  week_of_reporting VARCHAR(50),
  date_of_lecture DATE,
  lecturer_name VARCHAR(255),
  actual_present INT,
  venue VARCHAR(255),
  scheduled_time VARCHAR(100),
  topic_taught TEXT,
  learning_outcomes TEXT,
  lecturer_recommendations TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL
);
