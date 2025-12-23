import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { questions } from "../data/questions";


 let Quiz = () =>  {
  const { category } = useParams();
  const navigate = useNavigate();
  const quiz = questions[category];

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  const current = quiz[step];

  const handleClick = (option) => {

    const isCorrect = option === current.answer;
    setUserAnswers([
      ...userAnswers,
      {
        question: current.question,
        selected: option,
        correct: current.answer,
        isCorrect: isCorrect,
      },
    ]);

    if (isCorrect) {
      setScore(score + 1);
    }

    if (step + 1 === quiz.length) {
      sessionStorage.setItem("quizScore", score + (isCorrect ? 1 : 0));
      setStep(step + 1);
      return;
    }

    setStep(step + 1);
  };

  if (!current) {
    const finalScore = sessionStorage.getItem("quizScore");

    return (
      <div className="min-h-screen p-6 bg-teal-3x00">

        <h1 className="text-3xl font-bold text-center mb-4">Quiz Completed 🎉</h1>

        <p className="text-xl text-center mb-6">
          Score: <span className="font-bold text-blue-600">{finalScore}</span> / {quiz.length}
        </p>

        <div className="bg-white shadow-lg rounded p-4 max-w-3xl mx-auto">
          <h2 className="text-xl font-bold mb-3">Your Answers:</h2>

          {userAnswers.map((ans, index) => (
            <div
              key={index}
              className="border-b py-3"
            >
              <p className="font-semibold">
                {index + 1}. {ans.question}
              </p>

              <p>
                Your Answer:{" "}
                <span className={ans.isCorrect ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                  {ans.selected}
                </span>
              </p>

              {!ans.isCorrect && (
                <p>
                  Correct Answer:{" "}
                  <span className="text-blue-600 font-bold">{ans.correct}</span>
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-6">
          <button
            className="bg-indigo-600 text-white px-6 py-2 rounded"
            onClick={() => navigate("/select")}
          >
            Back to Categories
          </button>

          <button
            className="bg-green-600 text-white px-6 py-2 rounded"
            onClick={() => window.location.reload()}
          >
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-violet-300 relative">


      <button
        className="absolute top-4 left-4 bg-indigo-500 text-white px-4 py-1 rounded cursor-pointer"
        onClick={() => navigate("/select")}
      >
        ← Back
      </button>

      <h2 className="text-xl mb-4">{current.question}</h2>
<div className="grid grid-cols-2 gap-4">
  {current.options.map((opt) => (
    <button
      key={opt}
      className="w-full min-h-2 bg-blue-500 text-white px-6 py-3 rounded text-left hover:bg-blue-600 cursor-pointer"
      onClick={() => handleClick(opt)}
    >
      {opt}
    </button>
  ))}
</div>
    </div>
  );
}

export default Quiz;