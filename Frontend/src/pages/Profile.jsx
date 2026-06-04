import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  AiFillDashboard, AiOutlineFileText,
  AiOutlineGlobal, AiOutlineMessage, AiOutlineUser,
} from "react-icons/ai";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const lastPrediction = JSON.parse(localStorage.getItem("latest_prediction"));

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/signin");
          return;
        }

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/users/profile`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setUser(response.data);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.clear();
          navigate("/signin");
          return;
        }
        setError(err.response?.data?.message || "Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0f2f] text-white flex items-center justify-center">
        <h1 className="text-2xl font-semibold">Loading Profile...</h1>
      </div>
    );
  }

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
            className="text-white cursor-pointer flex items-center gap-3 font-semibold">
            <AiOutlineUser size={22} /><span>PROFILE</span>
          </p>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* TOP BAR */}
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">PROFILE</h2>
            <button onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg">
              Logout
            </button>
          </div>

          {error && (
            <p className="text-red-400 text-center">{error}</p>
          )}

          {/* PROFILE CARD */}
          <div className="bg-[#111636] rounded-2xl shadow-xl p-8">

            {/* Avatar Name */}
            <div className="flex items-center gap-6 border-b border-gray-700 pb-6">
              <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-3xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{user?.name || "User"}</h2>
                <p className="text-gray-400 text-sm">{user?.email}</p>
              </div>
            </div>

            {/* Personal Details */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-xs text-gray-400">Full Name</p>
                  <p className="font-medium mt-1">{user?.name}</p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="font-medium mt-1">{user?.email}</p>
                </div>
                <div className="bg-[#1a1f4a] p-4 rounded-xl">
                  <p className="text-xs text-gray-400">Member Since</p>
                  <p className="font-medium mt-1">
                    {new Date(user?.createdAt).toLocaleDateString("en-US", {
                      year: "numeric", month: "long", day: "numeric"
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Last Prediction Summary */}
            {lastPrediction && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Last Prediction</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#1a1f4a] p-4 rounded-xl">
                    <p className="text-xs text-gray-400">Role</p>
                    <p className="font-medium mt-1">{lastPrediction.role}</p>
                  </div>
                  <div className="bg-[#1a1f4a] p-4 rounded-xl">
                    <p className="text-xs text-gray-400">Avg Salary</p>
                    <p className="font-medium mt-1 text-blue-400">
                      {lastPrediction.currency} {lastPrediction.avgSalary?.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-[#1a1f4a] p-4 rounded-xl">
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="font-medium mt-1">{lastPrediction.location}</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;