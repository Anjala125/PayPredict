import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  AiFillDashboard, AiOutlineFileText,
  AiOutlineGlobal, AiOutlineMessage, AiOutlineUser,
} from "react-icons/ai";

function Predictionform() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    experience: "",
    role: "",
    education: "",
    location: "",
    skills: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    const { experience, role, education, location, skills } = formData;

    if (!experience || !role || !education || !location || !skills) {
      return setError("Please fill all fields");
    }

    try {
      setIsLoading(true);
      const token = localStorage.getItem("token");
      const skillsArray = skills.split(",").map((s) => s.trim()).filter(Boolean);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/predictions/predict`,
        { experience, role, education, location, skills: skillsArray },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const predictionData = { ...formData, skills: skillsArray, ...response.data };
      localStorage.setItem("latest_prediction", JSON.stringify(predictionData));
      navigate("/dashboard", { state: { predictionData } });

    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate("/signin");
        return;
      }
      setError(err.response?.data?.message || "Prediction failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0b0f2f] text-white">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f1535] hidden md:flex flex-col p-6">
        <h1 className="text-xl font-bold mb-10">VISION</h1>
        <nav className="space-y-4 text-gray-300">
          <p onClick={() => navigate("/dashboard")}
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiFillDashboard size={22} /><span>DASHBOARD</span>
          </p>
          <p onClick={() => navigate("/predictionform")}
            className="text-white cursor-pointer flex items-center gap-3 font-semibold">
            <AiOutlineFileText size={22} /><span>SALARY PREDICTION</span>
          </p>
          <p onClick={() => navigate("/oppurtunityhub")}
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineGlobal size={22} /><span>OPPORTUNITY HUB</span>
          </p>
          <p onClick={() => navigate("/chatbot")}
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineMessage size={22} /><span>AI CHATBOT</span>
          </p>
          <p onClick={() => navigate("/profile")}
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineUser size={22} /><span>PROFILE</span>
          </p>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-[#111636] p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-semibold text-center">Salary Prediction</h2>
          <p className="text-center text-gray-400 text-sm mt-2">
            Fill in your details to get an AI-powered salary estimate
          </p>

          {error && (
            <p className="text-red-400 text-sm text-center mt-4">{error}</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">

            <div>
              <label className="text-sm text-gray-400">Experience (Years)</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
                placeholder="e.g., 5"
                min="0"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Job Role</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
                placeholder="e.g., Software Engineer"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Education</label>
              <select
                name="education"
                value={formData.education}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
              >
                <option value="">Select Education</option>
                <option value="High School">High School</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="PhD">PhD</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
                placeholder="e.g., Bangalore"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-400">
                Skills <span className="text-gray-500">(comma separated)</span>
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 rounded-lg bg-[#1a1f4a] outline-none"
                placeholder="e.g., React, Node.js, MongoDB"
              />
            </div>

            <div className="md:col-span-2 mt-2">
              <button
                onClick={handlePredict}
                disabled={isLoading}
                className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition duration-300 disabled:opacity-50"
              >
                {isLoading ? "Predicting..." : "Predict Salary"}
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default Predictionform;