function Buttons({
  onButtonClick,
  onOperatorClick,
  onEqualsClick,
  onClearClick,
}) {
  return (
    <div className="buttons-container">
      <button onClick={() => onButtonClick("7")}>7</button>
      <button onClick={() => onButtonClick("8")}>8</button>
      <button onClick={() => onButtonClick("9")}>9</button>
      <button className="operator" onClick={() => onOperatorClick("/")}>
        ÷
      </button>

      <button onClick={() => onButtonClick("4")}>4</button>
      <button onClick={() => onButtonClick("5")}>5</button>
      <button onClick={() => onButtonClick("6")}>6</button>
      <button className="operator" onClick={() => onOperatorClick("+")}>
        +
      </button>

      <button onClick={() => onButtonClick("1")}>1</button>
      <button onClick={() => onButtonClick("2")}>2</button>
      <button onClick={() => onButtonClick("3")}>3</button>
      <button className="operator" onClick={() => onOperatorClick("-")}>
        -
      </button>

      <button onClick={() => onButtonClick("0")}>0</button>
      <button onClick={() => onButtonClick(".")}>.</button>
      <button className="equals" onClick={onEqualsClick}>
        =
      </button>
      <button className="operator" onClick={() => onOperatorClick("*")}>
        *
      </button>

      <button className="clear" onClick={onClearClick}>
        C
      </button>
    </div>
  );
}

export default Buttons;
