import React, { useState } from "react";

function LecturerForm({ courses, onSaved }) {
  const [form, setForm] = useState({
    course_id: "",
    week_of_reporting: "",
    date_of_lecture: "",
    lecturer_name: "",
    actual_present: "",
    venue: "",
    scheduled_time: "",
    topic_taught: "",
    learning_outcomes: "",
    lecturer_recommendations: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create a local lecture report object
    const lectureReport = {
      id: Date.now(), // unique ID for local use
      ...form,
      course_name: courses.find(c => c.id === parseInt(form.course_id))?.course_name || "",
      class_name: courses.find(c => c.id === parseInt(form.course_id))?.class_name || "",
      faculty_name: courses.find(c => c.id === parseInt(form.course_id))?.faculty_name || "",
    };

    // Call onSaved to update parent state
    onSaved(lectureReport);

    // Reset form
    setForm({
      course_id: "",
      week_of_reporting: "",
      date_of_lecture: "",
      lecturer_name: "",
      actual_present: "",
      venue: "",
      scheduled_time: "",
      topic_taught: "",
      learning_outcomes: "",
      lecturer_recommendations: "",
    });

    alert("✅ Lecture report saved locally!");
  };

  return (
    <div className="card shadow-sm p-4 border-0">
      <h4 className="text-primary mb-3">📋 Lecturer Reporting Form</h4>
      <form onSubmit={handleSubmit}>
        <div className="row g-2">
          <div className="col-12">
            <label className="form-label">Course</label>
            <select
              name="course_id"
              className="form-select"
              value={form.course_id}
              onChange={handleChange}
              required
            >
              <option value="">Select course</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.course_name} ({c.class_name})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">Week of Reporting</label>
            <input
              type="text"
              name="week_of_reporting"
              className="form-control"
              value={form.week_of_reporting}
              onChange={handleChange}
              placeholder="Week 1, Week 2..."
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Date of Lecture</label>
            <input
              type="date"
              name="date_of_lecture"
              className="form-control"
              value={form.date_of_lecture}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Lecturer Name</label>
            <input
              type="text"
              name="lecturer_name"
              className="form-control"
              value={form.lecturer_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Actual Students Present</label>
            <input
              type="number"
              name="actual_present"
              className="form-control"
              value={form.actual_present}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Venue</label>
            <input
              type="text"
              name="venue"
              className="form-control"
              value={form.venue}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Scheduled Time</label>
            <input
              type="time"
              name="scheduled_time"
              className="form-control"
              value={form.scheduled_time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label">Topic Taught</label>
            <input
              type="text"
              name="topic_taught"
              className="form-control"
              value={form.topic_taught}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label">Learning Outcomes</label>
            <textarea
              name="learning_outcomes"
              className="form-control"
              value={form.learning_outcomes}
              onChange={handleChange}
              rows={3}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label">Lecturer Recommendations</label>
            <textarea
              name="lecturer_recommendations"
              className="form-control"
              value={form.lecturer_recommendations}
              onChange={handleChange}
              rows={2}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-success w-100 mt-3">
          Submit Report
        </button>
      </form>
    </div>
  );
}

export default LecturerForm;
