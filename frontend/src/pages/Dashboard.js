import {
  Users,
  TrendingUp,
  GraduationCap,
  Award,
} from "lucide-react";

import StatCard from "../components/StatCard";
import { useStudents } from "../context/StudentContext";

function Dashboard() {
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

  const predictedStudents = students.filter(
    (student) =>
      ["High", "Moderate", "Low"].includes(student.performance)
  );

  const averageGrade = students.length
    ? (
        students.reduce(
          (total, student) => total + student.previousGrade,
          0
        ) / students.length
      ).toFixed(1)
    : 0;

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
          <p>Monitor student performance and academic progress.</p>
        </div>

        <span className="date-label">Academic Overview</span>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={students.length}
          description="Registered students"
          icon={Users}
        />

        <StatCard
          title="High Performance"
          value={high}
          description="Students performing well"
          icon={Award}
        />

        <StatCard
          title="Average Previous Grade"
          value={`${averageGrade}%`}
          description="Average of recorded grades"
          icon={TrendingUp}
        />

        <StatCard
          title="Predicted Students"
          value={predictedStudents.length}
          description="Students with AI predictions"
          icon={GraduationCap}
        />
      </div>

      <div className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Performance Distribution</h3>
              <p>Based on available predictions</p>
            </div>
          </div>

          <div className="performance-list">
            <div className="performance-item">
              <div className="performance-info">
                <span>High Performance</span>
                <strong>{high}</strong>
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
                <strong>{moderate}</strong>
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
                <strong>{low}</strong>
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
            Current student performance summary.
          </p>

          <div className="overview-number">
            {students.length}
          </div>

          <p className="overview-text">
            Students currently registered in this session.
          </p>

          <div className="overview-divider" />

          <div className="overview-row">
            <span>High performance</span>
            <strong>{high}</strong>
          </div>

          <div className="overview-row">
            <span>Low performance</span>
            <strong>{low}</strong>
          </div>
        </div>
      </div>

      <div className="panel students-panel">
        <div className="panel-heading">
          <div>
            <h3>Student Records</h3>
            <p>Overview of student academic records</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Study Hours</th>
                <th>Attendance</th>
                <th>Previous Grade</th>
                <th>Performance</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.studyHours} hrs</td>
                  <td>{student.attendance}%</td>
                  <td>{student.previousGrade}%</td>
                  <td>{student.performance}</td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="5">No students registered yet.</td>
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