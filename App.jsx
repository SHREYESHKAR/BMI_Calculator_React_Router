
import React, { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please enter valid height and weight!");
      return;
    }

    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(1));

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="page">
      <div className="calculator">

        <div className="icon">⚖</div>

        <h1>BMI Calculator</h1>

        <p className="subtitle">
          Calculate your Body Mass Index
        </p>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button
          className="calculate-btn"
          onClick={calculateBMI}
        >
          Calculate BMI
        </button>

        <button
          className="reset-btn"
          onClick={reset}
        >
          Reset
        </button>

        {bmi !== null && (
          <div className="result">
            <p>Your BMI Result</p>
            <h2>{bmi}</h2>
            <h3>{category}</h3>
          </div>
        )}

        <div className="footer">
          Your Health, Your Priority ♡
        </div>

      </div>
    </div>
  );
}

export default App;
