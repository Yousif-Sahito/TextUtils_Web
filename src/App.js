import "./App.css";
import React, { useState } from "react";

// import About from "./Components/About";
import Navbar from "./Components/Navbar";
import TextFroms from "./Components/TextFroms";
import Alert from "./Components/Alert";

// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  const [mode, setMode] = useState("dark");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type });
    setTimeout(() => setAlert(null), 1500);
  };

  const toggleMode = () => {
    if (mode === "dark") {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode enabled", "Success");
    } else {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
      showAlert("Dark mode enabled", "Success");
    }
  };

  return (
    <>
      <Navbar title="TextUtils2" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />

      <div className="container my-3">
        {/* It renders the first one that matches the current URL */}
        {/* <Routes> */}
          {/* <Route path="/about" element={<About mode={mode} />} /> */}
          <TextFroms heading="Enter the text to analyze" mode={mode} />
        
      </div>
      </>
    // </Router>
  );
}

export default App;
