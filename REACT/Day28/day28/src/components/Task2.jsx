import { useState, useEffect } from "react";

const Task2 = () => {
  const [time, setTime] = useState(0);
  const [status, setStatus] = useState("Ready");
  const [laps, setLaps] = useState([]);
  const running = status === "Running";

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setTime((p) => p + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const run = () => {
    setStatus("Running");
  };

  // Reset Timer
  const handleReset = () => {
    setStatus("Ready");
    setTime(0);
    setLaps([]);
  };

  // Convert seconds into HH:MM:SS
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const secs = seconds % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Record Lap
  const handleLap = () => {
    setLaps((p) => [...p, time]);
  };

  return (
    <div>
      <h1>STOPWATCH</h1>

      <h1>{formatTime(time)}</h1>

      <h3>{status}</h3>

      <button
        onClick={run}
        disabled={status !== "Ready"}
      >
        Start
      </button>

      <button
        onClick={() => setStatus("Paused")}
        disabled={!running}
      >
        Pause
      </button>

      <button
        onClick={run}
        disabled={status !== "Paused"}
      >
        Resume
      </button>

      <button onClick={handleReset}>
        Reset
      </button>

      <button
        onClick={handleLap}
        disabled={!running}
      >
        Lap
      </button>

      <hr />

      <h2>Lap Times</h2>

      {laps.length === 0 ? (
        <p>No laps recorded</p>
      ) : (
        <ul>
          {laps.map((lap, index) => (
            <li key={index}>
              Lap {index + 1}: {formatTime(lap)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Task2;
