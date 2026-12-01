import { useState } from "react";

import {
  Lightbulb,
  BrainCircuit,
  Sparkles,
} from "lucide-react";

import { getRecommendations } from "../services/api";
import { useStudents } from "../context/StudentContext";

function Recommendations() {
  const {
    lastPrediction,
    recommendations,
    setRecommendations,
  } = useStudents();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateRecommendations() {
    setLoading(true);
    setError("");

    try {
      const response = await getRecommendations(
        lastPrediction.student,
        lastPrediction.prediction
      );

      if (!Array.isArray(response.recommendations)) {
        throw new Error(
          "The backend returned an invalid recommendations format."
        );
      }

      setRecommendations(response.recommendations);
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
          <h1>Recommendations</h1>
          <p>Personalized academic improvement suggestions.</p>
        </div>
      </div>

      <div className="recommendation-intro">
        <Lightbulb size={25} />

        <div>
          <h3>Improve Your Academic Performance</h3>

          <p>
            Generate recommendations based on the student's
            academic information and AI prediction.
          </p>
        </div>
      </div>

      {!lastPrediction ? (
        <div className="panel empty-state">
          <BrainCircuit size={35} />

          <h3>No prediction available</h3>

          <p>
            Go to AI Prediction and generate a student performance
            prediction first.
          </p>
        </div>
      ) : (
        <>
          <div className="panel">
            <h3>Latest Student Prediction</h3>

            <p className="panel-description">
              Performance category returned by the AI model.
            </p>

            <h2
              className={`recommendation-result ${lastPrediction.prediction.toLowerCase()}`}
            >
              {lastPrediction.prediction} Performance
            </h2>

            <button
              className="primary-button"
              onClick={generateRecommendations}
              disabled={loading}
            >
              <Sparkles size={17} />

              {loading
                ? "Generating..."
                : "Generate Recommendations"}
            </button>
          </div>

          {error && (
            <div className="api-error">
              <strong>Recommendation request failed</strong>
              <p>{error}</p>
            </div>
          )}

          {recommendations.length > 0 && (
            <div className="recommendation-grid">
              {recommendations.map((item, index) => (
                <div
                  className="panel recommendation-card"
                  key={index}
                >
                  <div className="recommendation-icon">
                    <Lightbulb size={23} />
                  </div>

                  <span className="recommendation-category">
                    {item.category || "Academic Improvement"}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Recommendations;