import Display from "./Display";
import Buttons from "./Buttons";
import React, { useState } from "react";
import "./App.css";

function App() {
  const [currentInput, setCurrentInput] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);

  function handleButtonClick(num) {
    if (currentInput === "0") {
      setCurrentInput(num);
    } else {
      setCurrentInput(currentInput + num);
    }
  }

  function handleOperatorClick(op) {
    setPreviousValue(currentInput);
    setOperator(op);
    setCurrentInput("");
  }

  function handleEquals() {
    if (previousValue && operator && currentInput) {
      const prev = parseFloat(previousValue);
      const current = parseFloat(currentInput);
      let result;

      switch (operator) {
        case "+":
          result = prev + current;
          break;
        case "-":
          result = prev - current;
          break;
        case "*":
          result = prev * current;
          break;
        case "/":
          result = current !== 0 ? prev / current : "Error";
          break;
        default:
          return;
      }

      setCurrentInput(result.toString());
      setPreviousValue(null);
      setOperator(null);
    }
  }

  function handleClear() {
    setCurrentInput("0");
    setPreviousValue(null);
    setOperator(null);
  }

  return (
    <>
      <h2>Calculator :)</h2>
      <Display
        previous={
          previousValue && operator ? `${previousValue} ${operator}` : ""
        }
        current={currentInput}
      />
      <Buttons
        onButtonClick={handleButtonClick}
        onOperatorClick={handleOperatorClick}
        onEqualsClick={handleEquals}
        onClearClick={handleClear}
      />
    </>
  );
}

export default App;
