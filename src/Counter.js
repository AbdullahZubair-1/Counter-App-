import React, { useState } from 'react';
import './Counter.css';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <div className="counter-display">
        <span className="count-value">{count}</span>
      </div>
      <div className="button-group">
        <button className="btn btn-decrement" onClick={decrement}>
          -
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-increment" onClick={increment}>
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;