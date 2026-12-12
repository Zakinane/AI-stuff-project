import { useState } from "react";
import { BrainCircuit, Search, Trash2, RotateCcw } from "lucide-react";

import { useStudents } from "../context/StudentContext";
import { STUDY_TIME_OPTIONS, STUDY_TIME_SHORT } from "../data/mockData";

function Students({ onNavigate }) {
  const {
    students,
    addStudent,
    deleteStudent,
    resetStudents,
    setSelectedStudentId,
  } = useStudents();

  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState({
    name: "",
    studytime: "2",
    G1: "",
    G2: "",
    failures: "0",
    absences: "0",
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
      name: form.name.trim(),
      studytime: parseInt(form.studytime, 10),
      G1: parseInt(form.G1, 10),
      G2: parseInt(form.G2, 10),
      failures: parseInt(form.failures, 10),
      absences: parseInt(form.absences, 10),
    });

    setForm({
      name: "",
      studytime: "2",
      G1: "",
      G2: "",
      failures: "0",
      absences: "0",
    });
  }

  function handleQuickPredict(studentId) {
    setSelectedStudentId(studentId);
    if (onNavigate) {
      onNavigate("Prediction");
    }
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <h1>Student Information</h1>
          <p>Manage student academic records aligned with the ML feature schema.</p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={resetStudents}
          title="Restore default sample records"
        >
          <RotateCcw size={15} />
          Reset Sample Data
        </button>
      </div>

      <div className="panel form-panel">
        <h3>Add New Student</h3>

        <p className="panel-description">
          Enter the student's academic metrics (studytime 1-4, period grades G1/G2 0-20).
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
              <label>Weekly Study Time (1-4)</label>
              <select
                name="studytime"
                value={form.studytime}
                onChange={handleChange}
              >
                {STUDY_TIME_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>First Period Grade G1 (0-20)</label>
              <input
                type="number"
                name="G1"
                min="0"
                max="20"
                step="1"
                value={form.G1}
                onChange={handleChange}
                placeholder="e.g. 14"
                required
              />
            </div>

            <div className="form-group">
              <label>Second Period Grade G2 (0-20)</label>
              <input
                type="number"
                name="G2"
                min="0"
                max="20"
                step="1"
                value={form.G2}
                onChange={handleChange}
                placeholder="e.g. 15"
                required
              />
            </div>

            <div className="form-group">
              <label>Past Class Failures</label>
              <input
                type="number"
                name="failures"
                min="0"
                step="1"
                value={form.failures}
                onChange={handleChange}
                placeholder="e.g. 0"
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Absences</label>
              <input
                type="number"
                name="absences"
                min="0"
                step="1"
                value={form.absences}
                onChange={handleChange}
                placeholder="e.g. 4"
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

          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student..."
            />
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Study Time</th>
                <th>G1 / G2</th>
                <th>Failures</th>
                <th>Absences</th>
                <th>Performance</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>
                    Level {student.studytime} ({STUDY_TIME_SHORT[student.studytime] || "-"})
                  </td>
                  <td>
                    {student.G1}/20 - {student.G2}/20
                  </td>
                  <td>{student.failures}</td>
                  <td>{student.absences}</td>
                  <td>
                    <span
                      className={`status ${
                        ["High", "Moderate", "Low"].includes(student.performance)
                          ? student.performance.toLowerCase()
                          : ""
                      }`}
                    >
                      {student.performance}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="icon-action-btn predict"
                        onClick={() => handleQuickPredict(student.id)}
                        title="Run AI prediction for this student"
                      >
                        <BrainCircuit size={14} />
                        Predict
                      </button>

                      <button
                        type="button"
                        className="icon-action-btn delete"
                        onClick={() => deleteStudent(student.id)}
                        title="Remove student"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="7">No matching students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;
