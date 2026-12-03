import { useRef, useState, useEffect } from "react";

const Task3 = () => {
  const [count, setCount] = useState(0);
  const timerRef = useRef(null);

  const handleStart = () => {
    if (timerRef.current !== null) {
      return;
    }

    timerRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const handleReset = () => {
    handleStop();
    setCount(0);
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div>
      <h1>Timer</h1>

      <h2>{count}</h2>

      <button onClick={handleStart}>Start</button>

      <button onClick={handleStop}>Stop</button>

      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default Task3;