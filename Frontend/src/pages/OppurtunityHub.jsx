import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  AiFillDashboard, AiOutlineFileText,
  AiOutlineGlobal, AiOutlineMessage, AiOutlineUser,
} from "react-icons/ai";

function OppurtunityHub() {
  const navigate = useNavigate();
  const [relatedTitles, setRelatedTitles] = useState([]);
  const [loading, setLoading] = useState(false);

  const lastPrediction = JSON.parse(localStorage.getItem("latest_prediction"));
  const role = lastPrediction?.role || "";
  const location = lastPrediction?.location || "";

  const jobBoards = [
    {
      name: "LinkedIn",
      color: "bg-blue-700 hover:bg-blue-800",
      icon: "💼",
      url: `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(role)}&location=${encodeURIComponent(location)}`,
    },
    {
      name: "Indeed",
      color: "bg-indigo-600 hover:bg-indigo-700",
      icon: "🔍",
      url: `https://www.indeed.com/jobs?q=${encodeURIComponent(role)}&l=${encodeURIComponent(location)}`,
    },
    {
      name: "Naukri",
      color: "bg-purple-600 hover:bg-purple-700",
      icon: "📋",
      url: `https://www.naukri.com/${encodeURIComponent(role.toLowerCase().replace(/ /g, "-"))}-jobs-in-${encodeURIComponent(location.toLowerCase().replace(/ /g, "-"))}`,
    },
    {
      name: "Glassdoor",
      color: "bg-green-600 hover:bg-green-700",
      icon: "🏢",
      url: `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${encodeURIComponent(role)}&locT=C&locId=&locKeyword=${encodeURIComponent(location)}`,
    },
    {
      name: "Internshala",
      color: "bg-orange-600 hover:bg-orange-700",
      icon: "🎓",
      url: `https://internshala.com/jobs/keyword-${encodeURIComponent(role.toLowerCase().replace(/ /g, "-"))}`,
    },
  ];

  const fetchRelatedTitles = async () => {
    if (!role) return;
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/predictions/related-titles`,
        { role, location },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRelatedTitles(response.data.titles || []);
    } catch (err) {
      console.error("Failed to fetch related titles:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { navigate("/signin"); return; }
    fetchRelatedTitles();
  }, []);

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
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineFileText size={22} /><span>SALARY PREDICTION</span>
          </p>
          <p onClick={() => navigate("/oppurtunityhub")}
            className="text-white cursor-pointer flex items-center gap-3 font-semibold">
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
      <main className="flex-1 p-6 space-y-6">

        {/* TOP BAR */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">OPPORTUNITY HUB</h2>
          <button onClick={() => navigate("/predictionform")}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition duration-300">
            + New Prediction
          </button>
        </div>

        {/* BASED ON PROFILE */}
        {lastPrediction ? (
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6">
            <p className="text-sm text-gray-200">Showing opportunities for</p>
            <h3 className="text-2xl font-bold mt-1">{role}</h3>
            <p className="text-gray-200 text-sm mt-1">📍 {location}</p>
          </div>
        ) : (
          <div className="bg-[#111636] rounded-2xl p-6 text-center text-gray-400">
            <p>No prediction found. Make a prediction first to see relevant opportunities.</p>
            <button onClick={() => navigate("/predictionform")}
              className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg">
              Make a Prediction
            </button>
          </div>
        )}

        {/* JOB BOARDS */}
        {lastPrediction && (
          <div className="bg-[#111636] rounded-2xl p-6">
            <h4 className="font-semibold mb-2">Quick Apply</h4>
            <p className="text-gray-400 text-sm mb-6">
              Search for <span className="text-white font-medium">{role}</span> jobs in{" "}
              <span className="text-white font-medium">{location}</span> on top job boards
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {jobBoards.map((board) => (
                <a
                  key={board.name}
                  href={board.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${board.color} p-4 rounded-xl flex items-center gap-3 font-semibold transition duration-300`}
                >
                  <span className="text-2xl">{board.icon}</span>
                  <span>{board.name}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* RELATED JOB TITLES */}
        <div className="bg-[#111636] rounded-2xl p-6">
          <h4 className="font-semibold mb-2">Related Job Titles</h4>
          <p className="text-gray-400 text-sm mb-6">
            AI-suggested roles similar to{" "}
            <span className="text-white font-medium">{role || "your role"}</span>
          </p>

          {loading ? (
            <p className="text-gray-400 text-sm">Fetching suggestions...</p>
          ) : relatedTitles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedTitles.map((title, i) => (
                <div key={i} className="bg-[#1a1f4a] p-4 rounded-xl flex justify-between items-center">
                  <span className="font-medium">{title}</span>
                  <div className="flex gap-2">
                    {/* Links */}
                    <a
                      href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(title)}&location=${encodeURIComponent(location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full transition"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={`https://www.indeed.com/jobs?q=${encodeURIComponent(title)}&l=${encodeURIComponent(location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded-full transition"
                    >
                      Indeed
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">
              {role ? "No suggestions available." : "Make a prediction first to see related titles."}
            </p>
          )}
        </div>

      </main>
    </div>
  );
}

export default OppurtunityHub;