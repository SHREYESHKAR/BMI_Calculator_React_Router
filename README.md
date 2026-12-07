# EXPERIMENT 6 : BMI CALCULATOR USING REACT
## NAME : SHREYESHKAR SEKAR
## REGISTRATION NUMBER : 212224220099
## DATE : 05/12/2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
App.jsx

```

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



```

App.css

```

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #root {
  width: 100%;
  min-height: 100%;
}

body {
  font-family: 'Poppins', sans-serif;
}

#root {
  max-width: none;
  text-align: initial;
}

.page {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px 20px;
  background: linear-gradient(135deg, #b7e4c7, #74c69d, #d8f3dc);
}

.calculator {
  width: 400px;
  background: #ffffff;
  padding: 40px 35px;
  border-radius: 25px;
  text-align: center;
  box-shadow: 0 20px 45px rgba(8, 65, 45, 0.18);
  border-top: 7px solid #2d6a4f;
}

.icon {
  width: 75px;
  height: 75px;
  background: #d8f3dc;
  color: #2d6a4f;
  border-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 38px;
  font-weight: bold;
  margin: 0 auto 20px;
}

.calculator h1 {
  font-size: 32px;
  font-weight: 800;
  color: #1b4332;
  margin-bottom: 10px;
}

.subtitle {
  color: #6b9080;
  font-size: 13px;
  margin-bottom: 30px;
  line-height: 1.6;
}

.input-group {
  text-align: left;
  margin-bottom: 22px;
}

.input-group label {
  display: block;
  color: #245c43;
  font-weight: 600;
  margin-bottom: 9px;
  font-size: 14px;
}

.input-group input {
  width: 100%;
  padding: 15px;
  border: 2px solid #d8f3dc;
  border-radius: 12px;
  outline: none;
  font-size: 14px;
  background: #f6fff8;
  color: #1b4332;
  transition: 0.3s;
}

.input-group input::placeholder {
  color: #9bb9a7;
}

.input-group input:focus {
  border-color: #40916c;
  box-shadow: 0 0 0 4px rgba(64, 145, 108, 0.12);
}

.calculate-btn,
.reset-btn {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.calculate-btn {
  background: linear-gradient(135deg, #2d6a4f, #40916c);
  color: white;
  margin-top: 5px;
  box-shadow: 0 6px 15px rgba(45, 106, 79, 0.2);
}

.calculate-btn:hover {
  background: linear-gradient(135deg, #1b4332, #2d6a4f);
  transform: translateY(-3px);
}

.reset-btn {
  background: #e9f5ec;
  color: #2d6a4f;
  margin-top: 13px;
}

.reset-btn:hover {
  background: #cdebd5;
}

.result {
  margin-top: 25px;
  padding: 25px;
  background: linear-gradient(135deg, #d8f3dc, #b7e4c7);
  border-radius: 18px;
  border: 1px solid #95d5b2;
}

.result p {
  color: #386641;
  font-size: 13px;
  font-weight: 500;
}

.result h2 {
  color: #1b4332;
  font-size: 45px;
  font-weight: 800;
  margin: 10px 0;
}

.result h3 {
  color: #2d6a4f;
  font-size: 17px;
  font-weight: 600;
}

.footer {
  margin-top: 25px;
  color: #74a68b;
  font-size: 12px;
  letter-spacing: 0.5px;
}

@media (max-width: 450px) {
  .calculator {
    width: 100%;
    padding: 32px 23px;
  }

  .calculator h1 {
    font-size: 27px;
  }
}



```


## OUTPUT

![alt text](<Screenshot 2026-12-07 143447.png>)

![alt text](<Screenshot 2026-12-07 143504.png>)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
