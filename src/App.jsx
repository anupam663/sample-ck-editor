import { useState, useRef } from "react";
import CustomEditor from "./components/CustomEditor";
import "./App.css";

function App() {
  const [goal, setGoal] = useState("");
  const [problem, setProblem] = useState("");
  const [approach, setApproach] = useState("");
  const [isPreview, setIsPreview] = useState(false);

  const goalWordCountRef = useRef(null);
  const problemWordCountRef = useRef(null);
  const approachWordCountRef = useRef(null);

  const handleWordCountReady = (editor, containerRef) => {
    const wordCountPlugin = editor.plugins.get("WordCount");
    if (containerRef.current) {
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(wordCountPlugin.wordCountContainer);
    }
  };

  const handleSubmit = () => {
    console.log("Submitting content...");
    console.log({ goal, problem, approach });
    alert("Content submitted successfully! Check the console for details.");
  };

  return (
    <div className="app-container">
      <h1>CKEditor Demo</h1>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          className="submit-btn"
          style={{
            display: "inline-block",
            margin: "0 10px",
            backgroundColor: isPreview ? "#6c757d" : "#007bff",
          }}
          onClick={() => setIsPreview(!isPreview)}
        >
          {isPreview ? "Edit Content" : "Preview Mode"}
        </button>
      </div>

      {!isPreview ? (
        <>
          <div className="editor-section">
            <h2>Goal</h2>
            <CustomEditor
              value={goal}
              onChange={setGoal}
              placeholder="What is your goal?"
              onReady={(editor) =>
                handleWordCountReady(editor, goalWordCountRef)
              }
            />
            <div className="word-count-bar" ref={goalWordCountRef}></div>
          </div>

          <div className="editor-section">
            <h2>Problem Statement</h2>
            <CustomEditor
              value={problem}
              onChange={setProblem}
              placeholder="Describe the problem you're solving"
              onReady={(editor) =>
                handleWordCountReady(editor, problemWordCountRef)
              }
            />
            <div className="word-count-bar" ref={problemWordCountRef}></div>
          </div>

          <div className="editor-section">
            <h2>Approach</h2>
            <CustomEditor
              value={approach}
              onChange={setApproach}
              placeholder="How will you approach this?"
              onReady={(editor) =>
                handleWordCountReady(editor, approachWordCountRef)
              }
            />
            <div className="word-count-bar" ref={approachWordCountRef}></div>
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            Submit All Content
          </button>
        </>
      ) : (
        <div className="preview-container">
          <h2>Content Preview</h2>
          <div className="preview-item">
            <h3>Goal</h3>
            <div dangerouslySetInnerHTML={{ __html: goal }} />
          </div>
          <div className="preview-item">
            <h3>Problem Statement</h3>
            <div dangerouslySetInnerHTML={{ __html: problem }} />
          </div>
          <div className="preview-item">
            <h3>Approach</h3>
            <div dangerouslySetInnerHTML={{ __html: approach }} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
