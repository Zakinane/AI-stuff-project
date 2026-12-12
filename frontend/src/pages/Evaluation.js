import { useEffect, useState } from "react";

import {
  ChartNoAxesCombined,
  BrainCircuit,
  RefreshCw,
} from "lucide-react";

import { getModelEvaluation } from "../services/api";

function formatPercentage(value) {
  if (value === null || value === undefined) {
    return "N/A";
  }

  return `${(Number(value) * 100).toFixed(2)}%`;
}

function Evaluation() {
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadEvaluation() {
    setLoading(true);
    setError("");

    try {
      const response = await getModelEvaluation();
      setEvaluation(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvaluation();
  }, []);

  if (loading) {
    return (
      <div className="page-content">
        <h1>Model Evaluation</h1>
        <p>Loading model evaluation...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content">
        <h1>Model Evaluation</h1>

        <div className="api-error">
          <strong>Unable to load model evaluation</strong>
          <p>{error}</p>

          <button className="primary-button" onClick={loadEvaluation}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  const metrics = [
    { name: "Accuracy", value: evaluation.metrics.accuracy },
    { name: "Precision", value: evaluation.metrics.precision },
    { name: "Recall", value: evaluation.metrics.recall },
    { name: "F1-Score", value: evaluation.metrics.f1_score },
  ];

  const matrixValues = evaluation.confusion_matrix
    ? evaluation.confusion_matrix.matrix.flat()
    : [];
  const maxMatrixValue = Math.max(1, ...matrixValues);

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <h1>Model Evaluation</h1>
          <p>
            Live evaluation metrics on {evaluation.test_samples || "test"} held-out samples.
          </p>
        </div>

        <button className="primary-button" onClick={loadEvaluation}>
          <RefreshCw size={15} />
          Refresh Metrics
        </button>
      </div>

      <div className="panel evaluation-panel">
        <div className="prediction-title">
          <div className="prediction-icon">
            <BrainCircuit size={27} />
          </div>

          <div>
            <h3>{evaluation.model || "Random Forest"}</h3>

            <p className="panel-description">
              Weighted classification metrics from backend test dataset
            </p>
          </div>
        </div>

        <div className="metrics-grid">
          {metrics.map((metric) => (
            <div className="metric-card" key={metric.name}>
              <span>{metric.name}</span>

              <h2>{formatPercentage(metric.value)}</h2>

              <div className="progress-bar">
                <div
                  className="progress high"
                  style={{
                    width: `${Number(metric.value) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="prediction-title">
          <ChartNoAxesCombined size={25} />

          <div>
            <h3>Algorithm Comparison</h3>

            <p className="panel-description">
              Evaluated models registered in the backend pipeline.
            </p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Accuracy</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {(evaluation.comparison || []).map((model) => (
                <tr key={model.algorithm}>
                  <td>{model.algorithm}</td>

                  <td>{formatPercentage(model.accuracy)}</td>

                  <td>
                    <span
                      className={`status ${
                        model.status === "available" ? "high" : "moderate"
                      }`}
                    >
                      {model.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {evaluation.confusion_matrix && (
        <div className="panel">
          <h3>Confusion Matrix</h3>

          <p className="panel-description">
            Actual (rows) versus predicted (columns) student performance.
          </p>

          <div className="table-container">
            <table className="confusion-table">
              <thead>
                <tr>
                  <th>Actual / Predicted</th>

                  {evaluation.confusion_matrix.labels.map((label) => (
                    <th key={label}>{label}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {evaluation.confusion_matrix.matrix.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <td>
                      <strong>
                        {evaluation.confusion_matrix.labels[rowIndex]}
                      </strong>
                    </td>

                    {row.map((value, columnIndex) => {
                      const isDiagonal = rowIndex === columnIndex;
                      const intensity = (value / maxMatrixValue) * 0.45 + 0.08;
                      const cellStyle = isDiagonal
                        ? {
                            backgroundColor: `rgba(21, 151, 110, ${intensity.toFixed(2)})`,
                            fontWeight: 700,
                          }
                        : value > 0
                        ? {
                            backgroundColor: `rgba(217, 78, 78, ${(intensity * 0.7).toFixed(2)})`,
                          }
                        : {};

                      return (
                        <td
                          key={columnIndex}
                          className="matrix-cell"
                          style={cellStyle}
                        >
                          {value}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Evaluation;
