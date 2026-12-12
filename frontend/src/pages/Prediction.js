import { useEffect, useRef, useState } from "react";
import { ArrowRight, BrainCircuit, Sparkles } from "lucide-react";

import { predictStudent } from "../services/api";
import { useStudents } from "../context/StudentContext";
import { STUDY_TIME_OPTIONS } from "../data/mockData";

function Prediction({ onNavigate }) {
  const {
    students,
    selectedStudentId,
    setSelectedStudentId,
    updateStudentPerformance,
    setLastPrediction,
    setRecommendations,
  } = useStudents();

  const [form, setForm] = useState({
    studytime: "2",
    G1: "",
    G2: "",
    failures: "0",
    absences: "0",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const lastSyncedStudentIdRef = useRef(null);

  useEffect(() => {
    if (!selectedStudentId) {
      lastSyncedStudentIdRef.current = null;
      return;
    }
    if (lastSyncedStudentIdRef.current === selectedStudentId) {
      return;
    }
    const matched = students.find((s) => s.id === selectedStudentId);
    if (!matched) return;

    lastSyncedStudentIdRef.current = selectedStudentId;
    setForm({
      studytime: String(matched.studytime),
      G1: String(matched.G1),
      G2: String(matched.G2),
      failures: String(matched.failures),
      absences: String(matched.absences),
    });
    setResult(null);
    setError("");
  }, [selectedStudentId, students]);

  function handleSelectStudent(e) {
    const val = e.target.value;
    setSelectedStudentId(val ? Number(val) : null);
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setResult(null);
    setError("");
  }

  async function handlePrediction(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    const studentData = {
      studytime: parseInt(form.studytime, 10),
      G1: parseInt(form.G1, 10),
      G2: parseInt(form.G2, 10),
      failures: parseInt(form.failures, 10),
      absences: parseInt(form.absences, 10),
    };

    try {
      const response = await predictStudent(studentData);
      const prediction = response.prediction;

      if (!["High", "Moderate", "Low"].includes(prediction)) {
        throw new Error("The backend returned an invalid prediction.");
      }

      const selectedStudent = students.find((s) => s.id === selectedStudentId);

      const predictionResult = {
        studentId: selectedStudent ? selectedStudent.id : null,
        studentName: selectedStudent ? selectedStudent.name : "Custom Input",
        student: studentData,
        prediction,
        probabilities: response.probabilities || null,
        model: response.model || "Random Forest",
      };

      if (selectedStudent) {
        updateStudentPerformance(selectedStudent.id, prediction);
      }

      setResult(predictionResult);
      setLastPrediction(predictionResult);
      setRecommendations([]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <h1>AI Performance Prediction</h1>
          <p>Predict academic performance using the trained Random Forest classifier.</p>
        </div>
      </div>

      <div className="panel prediction-panel">
        <div className="prediction-title">
          <div className="prediction-icon">
            <BrainCircuit size={27} />
          </div>

          <div>
            <h3>Student Performance Analysis</h3>
            <p className="panel-description">
              Load an existing student or enter the 5 model features manually.
            </p>
          </div>
        </div>

        <form onSubmit={handlePrediction}>
          <div className="form-group preset-select-group">
            <label>Load Registered Student (optional)</label>
            <select
              value={selectedStudentId || ""}
              onChange={handleSelectStudent}
            >
              <option value="">-- Manual Input --</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name} (G1: {student.G1}, G2: {student.G2}, Study: {student.studytime})
                </option>
              ))}
            </select>
          </div>

          <div className="form-grid">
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
                placeholder="e.g. 15"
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
                placeholder="e.g. 16"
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
                placeholder="e.g. 2"
                required
              />
            </div>
          </div>

          <button className="primary-button" type="submit" disabled={loading}>
            <Sparkles size={17} />
            {loading ? "Analyzing..." : "Predict Performance"}
          </button>
        </form>

        {error && (
          <div className="api-error">
            <strong>Prediction failed</strong>
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="prediction-result">
            <span>
              AI Prediction Result - {result.studentName}
            </span>

            <h2 className={result.prediction.toLowerCase()}>
              {result.prediction} Performance
            </h2>

            <p>Prediction generated using {result.model}.</p>

            {result.probabilities && (
              <div className="probability-list">
                <h4>Class Probabilities</h4>

                {Object.entries(result.probabilities)
                  .sort((a, b) => Number(b[1]) - Number(a[1]))
                  .map(([category, probability]) => {
                    const pct = (Number(probability) * 100).toFixed(1);
                    return (
                      <div className="performance-item" key={category}>
                        <div className="performance-info">
                          <span>{category}</span>
                          <strong>{pct}%</strong>
                        </div>
                        <div className="progress-bar">
                          <div
                            className={`progress ${category.toLowerCase()}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {onNavigate && (
              <button
                type="button"
                className="secondary-button"
                style={{ marginTop: "18px" }}
                onClick={() => onNavigate("Recommendations")}
              >
                View Personalized Recommendations
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Prediction;
