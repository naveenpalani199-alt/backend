import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "Who developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: "Facebook"
  },
  {
    id: 2,
    question: "Which Hook is used to manage state?",
    options: ["useEffect", "useRef", "useState", "useMemo"],
    answer: "useState"
  },
  {
    id: 3,
    question: "Which Hook caches a calculated result?",
    options: ["useState", "useMemo", "useRef", "useEffect"],
    answer: "useMemo"
  }
];

const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (id, option) => {
    setAnswers((p) => ({
      ...p,
      [id]: option
    }));
  };

  const handleSubmit = () => {
    let total = 0;

    questions.forEach((e) => {
      if (answers[e.id] === e.answer) {
        total++;
      }
    });

    setScore(total);
    setSubmitted(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setScore(0);
    setSubmitted(false);
  };

  return (
    <div>
      {submitted ? (
        <div>
          <h2>Quiz Completed!</h2>

          <h3>Score: {score} / {questions.length}</h3>

          <button onClick={handleRestart}>
            Restart
          </button>
        </div>
      ) : (
        <div>
          {questions.map((e) => (
            <div key={e.id}>
              <h3>{e.id}. {e.question}</h3>

              {e.options.map((option) => (
                <div key={option}>
                  <label>
                    <input
                      type="radio"
                      name={`question-${e.id}`}
                      checked={answers[e.id] === option}
                      onChange={() => handleAnswer(e.id, option)}
                    />
                    {option}
                  </label>
                </div>
              ))}
            </div>
          ))}

          <br />

          <button
            onClick={handleSubmit}
            disabled={
              Object.keys(answers).length !== questions.length
            }
          >
            Submit Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;