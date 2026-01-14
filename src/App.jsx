import { useState } from "react";
import CustomEditor from "./components/CustomEditor";
import "./App.css";

function App() {
  const [goal, setGoal] = useState("<p>Enter your goal here...</p>");
  const [problem, setProblem] = useState("<p>Describe the problem...</p>");
  const [approach, setApproach] = useState("<p>Outline your approach...</p>");

  const handleSubmit = () => {
    console.log("Goal:", goal);
    console.log("Problem:", problem);
    console.log("Approach:", approach);

    // Send data to your backend
    // fetch('/api/save', { method: 'POST', body: JSON.stringify({ goal, problem, approach }) })
  };

  return (
    <div className="app-container">
      <h1>Multiple CKEditor Instances Demo</h1>

      <div className="editor-section">
        <h2>Goal</h2>
        <CustomEditor
          value={goal}
          onChange={setGoal}
          placeholder="What is your goal?"
        />
      </div>

      <div className="editor-section">
        <h2>Problem Statement</h2>
        <CustomEditor
          value={problem}
          onChange={setProblem}
          placeholder="Describe the problem you're solving"
        />
      </div>

      <div className="editor-section">
        <h2>Approach</h2>
        <CustomEditor
          value={approach}
          onChange={setApproach}
          placeholder="How will you approach this?"
        />
      </div>

      <button className="submit-btn" onClick={handleSubmit}>
        Submit All Content
      </button>
    </div>
  );
}

export default App;
