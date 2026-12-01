import { createContext, useContext, useState } from "react";
import { students as initialStudents } from "../data/mockData";

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);

  const [lastPrediction, setLastPrediction] = useState(null);

  const [recommendations, setRecommendations] = useState([]);

  function addStudent(student) {
    setStudents((previousStudents) => [
      ...previousStudents,
      {
        ...student,
        id: Date.now(),
        performance: "Not predicted",
      },
    ]);
  }

  function updateStudentPerformance(studentId, performance) {
    setStudents((previousStudents) =>
      previousStudents.map((student) =>
        student.id === studentId
          ? { ...student, performance }
          : student
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        updateStudentPerformance,
        lastPrediction,
        setLastPrediction,
        recommendations,
        setRecommendations,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error(
      "useStudents must be used inside StudentProvider"
    );
  }

  return context;
}