import { Link, useNavigate } from "react-router-dom";

export default function QuizSelect() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-sky-300 relative">

      <button
        className="absolute top-4 left-4 bg-indigo-500 text-white px-4 py-1 rounded"
        onClick={() => navigate("/login")}
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-5">Select Quiz Category</h1>

      <div className="flex flex-col gap-4">
        <Link to="/quiz/gk" className="bg-blue-500 text-white px-6 py-2 rounded">
          GK
        </Link>

        <Link to="/quiz/history" className="bg-green-500 text-white px-6 py-2 rounded">
          History
        </Link>

        <Link to="/quiz/science" className="bg-yellow-400 text-white px-6 py-2 rounded">
          Science
        </Link>
      </div>
    </div>
  );
}