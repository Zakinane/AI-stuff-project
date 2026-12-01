import { useState } from "react";
import { useStudents } from "../context/StudentContext";

function Students() {
  const { students, addStudent } = useStudents();

  const [form, setForm] = useState({
    name: "",
    studyHours: "",
    attendance: "",
    previousGrade: "",
    absences: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    addStudent({
      name: form.name,
      studyHours: Number(form.studyHours),
      attendance: Number(form.attendance),
      previousGrade: Number(form.previousGrade),
      absences: Number(form.absences),
    });

    setForm({
      name: "",
      studyHours: "",
      attendance: "",
      previousGrade: "",
      absences: "",
    });
  }

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <h1>Student Information</h1>
          <p>Manage student academic information.</p>
        </div>
      </div>

      <div className="panel form-panel">
        <h3>Add New Student</h3>

        <p className="panel-description">
          Enter the student's academic information below.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Student Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter student name"
                required
              />
            </div>

            <div className="form-group">
              <label>Study Hours (per week)</label>
              <input
                type="number"
                name="studyHours"
                min="0"
                value={form.studyHours}
                onChange={handleChange}
                placeholder="Example: 20"
                required
              />
            </div>

            <div className="form-group">
              <label>Attendance (%)</label>
              <input
                type="number"
                name="attendance"
                min="0"
                max="100"
                value={form.attendance}
                onChange={handleChange}
                placeholder="Example: 85"
                required
              />
            </div>

            <div className="form-group">
              <label>Previous Grade (%)</label>
              <input
                type="number"
                name="previousGrade"
                min="0"
                max="100"
                value={form.previousGrade}
                onChange={handleChange}
                placeholder="Example: 75"
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Absences</label>
              <input
                type="number"
                name="absences"
                min="0"
                value={form.absences}
                onChange={handleChange}
                placeholder="Example: 5"
                required
              />
            </div>
          </div>

          <button className="primary-button" type="submit">
            Add Student
          </button>
        </form>
      </div>

      <div className="panel students-panel">
        <div className="panel-heading">
          <div>
            <h3>Registered Students</h3>
            <p>{students.length} students in the current session</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Study Hours</th>
                <th>Attendance</th>
                <th>Previous Grade</th>
                <th>Absences</th>
                <th>Performance</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.studyHours}</td>
                  <td>{student.attendance}%</td>
                  <td>{student.previousGrade}%</td>
                  <td>{student.absences}</td>
                  <td>
                    <span
                      className={`status ${
                        ["High", "Moderate", "Low"].includes(
                          student.performance
                        )
                          ? student.performance.toLowerCase()
                          : ""
                      }`}
                    >
                      {student.performance}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;