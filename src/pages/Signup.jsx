import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [user, setUser] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user.username || !user.password) {
      setMessage("Please fill all fields!");
      return;
    }

    localStorage.setItem("userData", JSON.stringify(user));
    setMessage("Signup Successful! Now Login.");
    setTimeout(() => {
      navigate("/login");
    }, 500);

  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-800">

      <form
        className="
          bg-white p-6 shadow-lg rounded w-80
          animate-[fadeInUp_0.6s_ease-out]
        "
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-bold mb-4 text-center">Signup</h2>

        <input
          type="text"
          placeholder="Username"
          className="
            border p-2 w-full mb-3 rounded
            focus:outline-none focus:ring-2 focus:ring-blue-400
            transition
          "
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="
            border p-2 w-full mb-3 rounded
            focus:outline-none focus:ring-2 focus:ring-blue-400
            transition
          "
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button
          className="
            bg-blue-500 hover:bg-blue-600 text-white w-full p-2 rounded
            transition transform hover:scale-[1.03]
          "
        >
          Signup
        </button>

        {message && (
          <p className="text-center mt-3 text-sm text-green-600 animate-fadeIn">
            {message}
          </p>
        )}

        <p className="text-sm mt-3 text-center">
          Already have an account?
          <Link to="/login" className="text-blue-500 ml-1">Login</Link>
        </p>
      </form>
    </div>
  );
}