import { useState } from "react";
import { BrainCircuit, Sparkles } from "lucide-react";

import { predictStudent } from "../services/api";
import { useStudents } from "../context/StudentContext";

function Prediction() {
  const { setLastPrediction } = useStudents();

  const [form, setForm] = useState({
    studyHours: "",
    attendance: "",
    previousGrade: "",
    absences: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      studyHours: Number(form.studyHours),
      attendance: Number(form.attendance),
      previousGrade: Number(form.previousGrade),
      absences: Number(form.absences),
    };

    try {
      const response = await predictStudent(studentData);

      const prediction = response.prediction;

      if (!["High", "Moderate", "Low"].includes(prediction)) {
        throw new Error("The backend returned an invalid prediction.");
      }

      const predictionResult = {
        student: studentData,
        prediction,
        probabilities: response.probabilities || null,
        model: response.model || "Decision Tree",
      };

      setResult(predictionResult);
      setLastPrediction(predictionResult);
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
          <p>
            Predict academic performance using machine learning.
          </p>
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
              Enter academic information to generate a prediction.
            </p>
          </div>
        </div>

        <form onSubmit={handlePrediction}>
          <div className="form-grid">
            <div className="form-group">
              <label>Study Hours (per week)</label>

              <input
                type="number"
                name="studyHours"
                min="0"
                value={form.studyHours}
                onChange={handleChange}
                placeholder="e.g. 20"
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
                placeholder="e.g. 85"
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
                placeholder="e.g. 75"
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
                placeholder="e.g. 5"
                required
              />
            </div>
          </div>

          <button
            className="primary-button"
            type="submit"
            disabled={loading}
          >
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
            <span>AI Prediction Result</span>

            <h2 className={result.prediction.toLowerCase()}>
              {result.prediction} Performance
            </h2>

            <p>
              Prediction generated using {result.model}.
            </p>

            {result.probabilities && (
              <div className="probability-list">
                <h4>Prediction probabilities</h4>

                {Object.entries(result.probabilities).map(
                  ([category, probability]) => (
                    <div className="overview-row" key={category}>
                      <span>{category}</span>
                      <strong>
                        {(Number(probability) * 100).toFixed(1)}%
                      </strong>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Prediction;