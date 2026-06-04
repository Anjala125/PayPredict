import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  AiFillDashboard, AiOutlineFileText,
  AiOutlineGlobal, AiOutlineMessage, AiOutlineUser,
} from "react-icons/ai";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const userData = JSON.parse(localStorage.getItem("user"));
  const [predictionData, setPredictionData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { navigate("/signin"); return; }

    if (location.state?.predictionData) {
      setPredictionData(location.state.predictionData);
      localStorage.setItem("latest_prediction", JSON.stringify(location.state.predictionData));
    } else {
      const stored = localStorage.getItem("latest_prediction");
      if (stored) setPredictionData(JSON.parse(stored));
    }
  }, [location, navigate]);

  const chartData = predictionData
  ? [
      { year: "2022", salary: predictionData.yearlyTrend?.["2022"] || 0 },
      { year: "2023", salary: predictionData.yearlyTrend?.["2023"] || 0 },
      { year: "2024", salary: predictionData.yearlyTrend?.["2024"] || 0 },
      { year: "2025", salary: predictionData.yearlyTrend?.["2025"] || 0 },
    ]
  : [];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  const formatCurrency = (amount, currency = "USD") => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 0,
    }).format(amount);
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
            className="hover:text-white cursor-pointer flex items-center gap-3">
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
      <main className="flex-1 p-6 space-y-6">

        {/* TOP BAR */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">DASHBOARD</h2>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/predictionform")}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition duration-300"
            >
              + New Prediction
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>

        {/* TOP GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* WELCOME CARD */}
          <div className="lg:col-span-1 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6">
            <p className="text-sm text-gray-200">Welcome back,</p>
            <h3 className="text-2xl font-bold mt-2">{userData?.name || "User"}</h3>
            <p className="text-sm mt-4 text-gray-100">
              Predict salaries and explore insights.
            </p>
          </div>

          {/* SALARY OVERVIEW */}
          <div className="lg:col-span-2 bg-[#111636] rounded-2xl p-6">
            <h4 className="font-semibold mb-4">Salary Overview</h4>
            {predictionData ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-sm text-gray-400">Avg Salary</p>
                  <p className="text-lg font-bold text-blue-400">
                    {formatCurrency(predictionData.avgSalary, predictionData.currency)}
                  </p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-sm text-gray-400">Experience</p>
                  <p className="text-lg font-bold">{predictionData.experience} Yrs</p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-sm text-gray-400">Role</p>
                  <p className="text-lg font-bold truncate">{predictionData.role}</p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-lg font-bold">{predictionData.location}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p>No prediction data available.</p>
                <button onClick={() => navigate("/predictionform")}
                  className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg">
                  Make a Prediction
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* INSIGHTS */}
          <div className="bg-[#111636] rounded-2xl p-6">
            <h4 className="font-semibold mb-4">Insights</h4>
            {predictionData ? (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-400">Education</p>
                  <p className="text-sm font-medium">{predictionData.education}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Skills</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {(Array.isArray(predictionData.skills)
                      ? predictionData.skills
                      : predictionData.skills?.split(",")
                    )?.map((skill, i) => (
                      <span key={i}
                        className="text-xs bg-blue-600/30 text-blue-300 px-2 py-1 rounded-full">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
                {predictionData.summary && (
                  <div>
                    <p className="text-xs text-gray-400">AI Summary</p>
                    <p className="text-sm text-gray-300 mt-1">{predictionData.summary}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No insights available yet.</p>
            )}
          </div>

          {/* SALARY RANGE */}
          <div className="lg:col-span-2 bg-[#111636] rounded-2xl p-6">
            <h4 className="font-semibold mb-4">Salary Range</h4>
            {predictionData ? (
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1a1f4a] p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-400 mb-2">Min</p>
                  <p className="text-xl font-bold text-purple-400">
                    {formatCurrency(predictionData.minSalary, predictionData.currency)}
                  </p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl text-center border border-blue-500">
                  <p className="text-xs text-gray-400 mb-2">Average</p>
                  <p className="text-xl font-bold text-blue-400">
                    {formatCurrency(predictionData.avgSalary, predictionData.currency)}
                  </p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-400 mb-2">Max</p>
                  <p className="text-xl font-bold text-green-400">
                    {formatCurrency(predictionData.maxSalary, predictionData.currency)}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400">No salary data yet.</p>
            )}
          </div>
        </div>

        {/* CHARTS */}
        {predictionData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

           {/* LINE CHART */}
<div className="bg-[#111636] rounded-2xl p-6">
  <h4 className="font-semibold mb-4">Salary Growth (Last 4 Years)</h4>
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={chartData}>
      <CartesianGrid strokeDasharray="3 3" stroke="#1a1f4a" />
      <XAxis dataKey="year" stroke="#9ca3af" />
      <YAxis stroke="#9ca3af" />
      <Tooltip contentStyle={{ backgroundColor: "#1a1f4a", border: "none", borderRadius: "8px" }} />
      <Legend />
      <Line type="monotone" dataKey="salary" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6 }} />
    </LineChart>
  </ResponsiveContainer>
</div>

{/* BAR CHART */}
<div className="bg-[#111636] rounded-2xl p-6">
  <h4 className="font-semibold mb-4">Salary Comparison (Last 4 Years)</h4>
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={chartData}>
      <CartesianGrid strokeDasharray="3 3" stroke="#1a1f4a" />
      <XAxis dataKey="year" stroke="#9ca3af" />
      <YAxis stroke="#9ca3af" />
      <Tooltip contentStyle={{ backgroundColor: "#1a1f4a", border: "none", borderRadius: "8px" }} />
      <Legend />
      <Bar dataKey="salary" fill="#3b82f6" radius={[8, 8, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
</div>
          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;