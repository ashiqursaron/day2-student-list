import React, { useState } from "react";
import List from "./List";

function App() {
  // Initial student list
  const [students, setStudents] = useState([
    { id: 1, name: "Ashiqur Saron", grade: 85, passed: true },
    { id: 2, name: "Tanim Noor", grade: 58, passed: false },
    { id: 3, name: "Hasin Sifat", grade: 91, passed: true },
  ]);

  
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");

  
  const handleAddStudent = () => {
    if (name.trim() === "" || grade === "") {
      alert("Please enter both name and grade.");
      return;
    }

    const numericGrade = Number(grade);
    const newStudent = {
      id: students.length + 1,
      name,
      grade: numericGrade,
      passed: numericGrade >= 60, // Pass if grade ≥ 60
    };

    setStudents([...students, newStudent]);
    setName("");
    setGrade("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Student List</h1>

      {/* Input fields and button */}
      <div className="enter-info" style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="number"
          placeholder="Enter grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          style={{ marginRight: "10px", padding: "5px", width: "120px" }}
        />
        <button onClick={handleAddStudent} style={{ padding: "6px 12px" }}>
          +
        </button>
      </div>

      {/*  Student table */}
      <List students={students} />
    </div>
  );
}

export default App;
