import { useState, useEffect, useRef } from "react";

const Task3 = () => {
  const [count, setCount] = useState(0);
  const [laps, setLaps] = useState([]);

  const timerRef = useRef(null);

  const handleStart = () => {
    if (timerRef.current !== null) {
      return;
    }

    timerRef.current = setInterval(() => {
      setCount((p) => p + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const handleReset = () => {
    handleStop();
    setCount(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((p) => [...p, count]);
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div>
      <h1>Stopwatch Application</h1>

      <h2>{count} Seconds</h2>

      <button onClick={handleStart}>Start</button>

      <button onClick={handleStop}>Stop</button>

      <button onClick={handleReset}>Reset</button>

      <button onClick={handleLap}>Lap</button>

      <h2>Lap Times</h2>

      {laps.map((e, i) => (
        <p key={i}>
          Lap {i+ 1}: {e} Seconds
        </p>
      ))}

      <h3>Total Laps: {laps.length}</h3>
    </div>
  );
};

export default  Task3;