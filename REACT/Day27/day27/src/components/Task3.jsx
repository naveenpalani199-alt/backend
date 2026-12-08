import { useState, lazy, Suspense } from "react";

const Quiz = lazy(() => import("./Quiz"));

const Task3 = () => {
  const [start, setStart] = useState(false);

  return (
    <div>
      <h1>Quiz Application</h1>

      {!start ? (
        <button onClick={() => setStart(true)}>
          Start Quiz
        </button>
      ) : (
        <Suspense fallback={<h2>Loading quiz...</h2>}>
          <Quiz />
        </Suspense>
      )}
    </div>
  );
};

export default Task3;