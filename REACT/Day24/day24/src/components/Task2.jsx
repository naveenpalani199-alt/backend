import { useState, useCallback, useEffect } from "react";

const Task2 = () => {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState(false);


  const increment = useCallback(() => {
    setCount((p) => p + 1);
  }, []);


  const decrement = useCallback(() => {
    setCount((p) => p - 1);
  }, []);


  const reset = useCallback(() => {
    setCount(0);
  }, []);


  useEffect(() => {
    console.log("Increment function reference changed");
  }, [increment]);

  useEffect(() => {
    console.log("Decrement function reference changed");
  }, [decrement]);

  useEffect(() => {
    console.log("Reset function reference changed");
  }, [reset]);

  return (
    <div
      style={{
        backgroundColor: theme ? "black" : "white",
        color: theme ? "white" : "black",
        colorScheme: theme ? "dark" : "light",
        padding: "20px",
      }}
    >
      <h1>Counter Application</h1>

      <h2>Count: {count}</h2>

      <button onClick={increment}>Increment</button>

      <button onClick={decrement}>Decrement</button>

      <button onClick={reset}>Reset</button>

      <br /><br />

      <button onClick={() => setTheme((p) => !p)}>
        {theme ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
};

export default Task2;
