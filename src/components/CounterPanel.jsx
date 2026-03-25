import { useState } from "react";

function CounterPanel() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((currentCount) => currentCount + 1);
  };

  const handleDecrement = () => {
    setCount((currentCount) => (currentCount > 0 ? currentCount - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-panel">
      <div className={`counter-display ${count > 0 ? "counter-active" : ""}`}>
        <span>Count</span>
        <strong>{count}</strong>
      </div>
      <div className="button-row">
        <button onClick={handleIncrement} type="button">
          Increment
        </button>
        <button onClick={handleDecrement} type="button">
          Decrement
        </button>
        <button onClick={handleReset} type="button" className="button-muted">
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterPanel;
