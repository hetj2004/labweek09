import React, { useState } from "react";
import InfoCard from "./components/InfoCard";
import Badge from "./components/Badge";
import "./App.css";

function App() {
  // ----- STATE (held in parent) -----
  const [student] = useState({
    name: "Het Jasani",
    course: "COMP 3123 – Full Stack Development I",
    labTitle: "Lab Week 09 – React JS",
    semester: "Fall 2025"
  });

  const [topics] = useState([
    "Create React App (CRA)",
    "Components & Props",
    "State (useState)",
    "Props drilling (parent → child)",
    "Basic styling"
  ]);

  const [tasks] = useState([
    "Modify default layout",
    "Show info via state/props",
    "Run and test locally",
    "Zip project (no node_modules)",
    "Push to GitHub & submit link",
    "Upload screenshots"
  ]);

  return (
    <div className="container">
      <header>
        <h1>{student.labTitle}</h1>
        <div className="badges">
          <Badge label="Student" value={student.name} />
          <Badge label="Course" value={student.course} />
          <Badge label="Semester" value={student.semester} />
        </div>
      </header>

      <main>
        <InfoCard title="Topics Covered" items={topics} />
        <InfoCard title="To-Do for Submission" items={tasks} />
      </main>

      <footer>
        <p>
          Built with React • Edit <code>src/App.js</code> and save to reload.
        </p>
      </footer>
    </div>
  );
}

export default App;
