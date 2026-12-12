import {
  Users,
  TrendingUp,
  GraduationCap,
  Award,
  ArrowRight,
} from "lucide-react";

import StatCard from "../components/StatCard";
import { useStudents } from "../context/StudentContext";
import { STUDY_TIME_SHORT } from "../data/mockData";

function Dashboard({ onNavigate }) {
  const { students } = useStudents();

  const high = students.filter(
    (student) => student.performance === "High"
  ).length;

  const moderate = students.filter(
    (student) => student.performance === "Moderate"
  ).length;

  const low = students.filter(
    (student) => student.performance === "Low"
  ).length;

  const predictedStudents = students.filter((student) =>
    ["High", "Moderate", "Low"].includes(student.performance)
  );

  const averageGrade = students.length
    ? (
        students.reduce(
          (total, student) => total + (student.G1 + student.G2) / 2,
          0
        ) / students.length
      ).toFixed(1)
    : "0.0";

  const averageAbsences = students.length
    ? (
        students.reduce((total, student) => total + student.absences, 0) /
        students.length
      ).toFixed(1)
    : "0.0";

  const highPercentage = students.length
    ? (high / students.length) * 100
    : 0;

  const moderatePercentage = students.length
    ? (moderate / students.length) * 100
    : 0;

  const lowPercentage = students.length
    ? (low / students.length) * 100
    : 0;

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <h1>Academic Dashboard</h1>
          <p>Monitor student performance, grades, and ML prediction coverage.</p>
        </div>

        <span className="date-label">Random Forest Overview</span>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={students.length}
          description="Registered in session"
          icon={Users}
        />

        <StatCard
          title="High Performance"
          value={high}
          description="Top-tier predicted students"
          icon={Award}
        />

        <StatCard
          title="Average Period Grade"
          value={`${averageGrade}/20`}
          description="Mean of G1 & G2 scores"
          icon={TrendingUp}
        />

        <StatCard
          title="Predicted Students"
          value={predictedStudents.length}
          description="Evaluated by AI model"
          icon={GraduationCap}
        />
      </div>

      <div className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Performance Distribution</h3>
              <p>Breakdown by predicted performance tier</p>
            </div>
          </div>

          <div className="performance-list">
            <div className="performance-item">
              <div className="performance-info">
                <span>High Performance</span>
                <strong>
                  {high} ({highPercentage.toFixed(0)}%)
                </strong>
              </div>

              <div className="progress-bar">
                <div
                  className="progress high"
                  style={{ width: `${highPercentage}%` }}
                />
              </div>
            </div>

            <div className="performance-item">
              <div className="performance-info">
                <span>Moderate Performance</span>
                <strong>
                  {moderate} ({moderatePercentage.toFixed(0)}%)
                </strong>
              </div>

              <div className="progress-bar">
                <div
                  className="progress moderate"
                  style={{ width: `${moderatePercentage}%` }}
                />
              </div>
            </div>

            <div className="performance-item">
              <div className="performance-info">
                <span>Low Performance</span>
                <strong>
                  {low} ({lowPercentage.toFixed(0)}%)
                </strong>
              </div>

              <div className="progress-bar">
                <div
                  className="progress low"
                  style={{ width: `${lowPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <h3>Quick Overview</h3>

          <p className="panel-description">
            Current cohort indicators and quick actions.
          </p>

          <div className="overview-number">{students.length}</div>

          <p className="overview-text">
            Students tracked with G1/G2 grades and study habits.
          </p>

          <div className="overview-divider" />

          <div className="overview-row">
            <span>Average absences</span>
            <strong>{averageAbsences} days</strong>
          </div>

          <div className="overview-row">
            <span>High / Low split</span>
            <strong>
              {high} / {low}
            </strong>
          </div>

          {onNavigate && (
            <button
              type="button"
              className="primary-button"
              style={{ marginTop: "18px", width: "100%", justifyContent: "center" }}
              onClick={() => onNavigate("Prediction")}
            >
              Run New Prediction
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="panel students-panel">
        <div className="panel-heading">
          <div>
            <h3>Student Records</h3>
            <p>Overview of academic metrics sent to the ML model</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Study Time</th>
                <th>G1 / G2</th>
                <th>Failures</th>
                <th>Absences</th>
                <th>Performance</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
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
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="6">No students registered yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
