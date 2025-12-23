import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const saved = JSON.parse(localStorage.getItem("userData"));

  const [user, setUser] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/select");

    if (!user.username || !user.password) {
      setMessage("Please fill all fields!");
      return;
    }

    if (saved && user.username === saved.username && user.password === saved.password) {
      setMessage("Login Successful!");
      setTimeout(() => {
        ("/select");
      }, 200);
    } else {
      setMessage("Invalid Username or Password!");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-green-400">

      <form
        className="
          bg-white p-6 shadow-lg rounded w-80
        "
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="
            border p-2 w-full mb-3 rounded
            focus:outline-none focus:ring-2 focus:ring-green-400
            transition
          "
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="
            border p-2 w-full mb-3 rounded
            focus:outline-none focus:ring-2 focus:ring-green-400
            transition
          "
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button
          className="
            bg-green-500 hover:bg-green-600 text-white w-full p-2 rounded
            transition transform hover:scale-[1.03]
          "
        >
          Login
        </button>

        {message && (
          <p
            className={`
              text-center mt-3 text-sm
              ${message === "Login Successful!" ? "text-green-600" : "text-red-600"}
              animate-fadeIn
            `}
          >
            {message}
          </p>
        )}

        <p className="text-sm mt-3 text-center">
          No Account?
          <Link to="/" className="text-blue-600 ml-1">Signup</Link>
        </p>
      </form>
    </div>
  );
}