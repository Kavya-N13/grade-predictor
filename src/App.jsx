import React, { useState } from "react";

function App() {
  const [marks, setMarks] = useState("");
  const [grade, setGrade] = useState("");

  const calculateGrade = () => {
    const m = parseInt(marks);

    if (m >= 90) setGrade("A");
    else if (m >= 75) setGrade("B");
    else if (m >= 50) setGrade("C");
    else setGrade("Fail");
  };

  return (
    <div>
      <h1>Student Grade Predictor</h1>
      <input
        type="number"
        placeholder="Enter Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />
      <br /><br />
      <button onClick={calculateGrade}>Predict</button>

      {grade && <h2>Grade: {grade}</h2>}
    </div>
  );
}

export default App;