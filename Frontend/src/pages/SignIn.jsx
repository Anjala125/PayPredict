import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SignIn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");
  }, [navigate]);

  const handleChange = (e) => {
    setError(""); 
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) return setError("All fields are required");
    if (!emailRegex.test(email)) return setError("Please enter a valid email address");

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        { email, password }
      );

    
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setSuccess("Login successful! Redirecting...");
      setError("");

      setTimeout(() => navigate("/dashboard"), 1500);

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen flex bg-[#0b0f2f] text-white">

      {/* LEFT SIDE */}
      <div
        className="hidden lg:flex w-1/2 relative bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/download.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-blue-900/40"></div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <p className="uppercase tracking-[0.3em] text-gray-300 text-sm">
            Inspired by the future
          </p>
          <h1 className="text-5xl font-extrabold mt-6 leading-tight">
            Employee <br />
            Salary <span className="text-blue-400">Predictor</span>
          </h1>
          <p className="mt-6 text-gray-300 max-w-md leading-relaxed">
            Predict employee salaries using modern data-driven intelligence.
            Simple, fast, and built for the future.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md bg-[#111636] p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-semibold text-center">Nice to see you!</h2>
          <p className="text-center text-gray-400 text-sm mt-2">
            Enter your email and password to sign in
          </p>

          {error && (
            <p className="text-red-400 text-sm text-center mt-4">{error}</p>
          )}
          {success && (
            <p className="text-green-400 text-sm text-center mt-4">{success}</p>
          )}

          <form className="space-y-4 mt-6" onSubmit={validate}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition duration-300 disabled:opacity-60"
            >
              {loading ? "Signing In..." : "SIGN IN"}
            </button>
          </form>

          <div className="flex justify-center items-center gap-2 mt-4">
            <p className="text-gray-400 text-sm">Don't have an account?</p>
            <p className="cursor-pointer hover:underline" onClick={() => navigate("/")}>
              Sign Up
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SignIn;