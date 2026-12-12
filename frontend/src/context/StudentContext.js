import { createContext, useContext, useEffect, useState } from "react";
import { students as initialStudents } from "../data/mockData";

const STORAGE_KEY = "student_success_students_v1";

const StudentContext = createContext();

function loadStoredStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialStudents;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return initialStudents;
    const hasValidSchema = parsed.every(
      (item) =>
        item &&
        typeof item.name === "string" &&
        typeof item.studytime === "number" &&
        typeof item.G1 === "number" &&
        typeof item.G2 === "number"
    );
    return hasValidSchema ? parsed : initialStudents;
  } catch {
    return initialStudents;
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadStoredStudents);
  const [lastPrediction, setLastPrediction] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  function addStudent(student) {
    const newStudent = {
      ...student,
      id: Date.now(),
      performance: student.performance || "Not predicted",
    };
    setStudents((previousStudents) => [...previousStudents, newStudent]);
    return newStudent;
  }

  function deleteStudent(studentId) {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== studentId)
    );
    if (selectedStudentId === studentId) {
      setSelectedStudentId(null);
    }
  }

  function updateStudentPerformance(studentId, performance) {
    setStudents((previousStudents) =>
      previousStudents.map((student) =>
        student.id === studentId ? { ...student, performance } : student
      )
    );
  }

  function resetStudents() {
    setStudents(initialStudents);
    setSelectedStudentId(null);
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        deleteStudent,
        updateStudentPerformance,
        resetStudents,
        lastPrediction,
        setLastPrediction,
        recommendations,
        setRecommendations,
        selectedStudentId,
        setSelectedStudentId,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be used inside StudentProvider");
  }

  return context;
}
