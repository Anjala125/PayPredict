import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  AiFillDashboard, AiOutlineFileText,
  AiOutlineGlobal, AiOutlineMessage, AiOutlineUser,
} from "react-icons/ai";

function Chatbot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm your Career AI Assistant. Ask me anything about salaries, career paths, skills, or job hunting!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/signin");
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/chatbot/ask`,
        { question: input },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const botMessage = { role: "bot", text: response.data.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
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
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineFileText size={22} /><span>SALARY PREDICTION</span>
          </p>
          <p onClick={() => navigate("/oppurtunityhub")}
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineGlobal size={22} /><span>OPPORTUNITY HUB</span>
          </p>
          <p onClick={() => navigate("/chatbot")}
            className="text-white cursor-pointer flex items-center gap-3 font-semibold">
            <AiOutlineMessage size={22} /><span>AI CHATBOT</span>
          </p>
          <p onClick={() => navigate("/profile")}
            className="hover:text-white cursor-pointer flex items-center gap-3">
            <AiOutlineUser size={22} /><span>PROFILE</span>
          </p>
        </nav>
      </aside>

      {/* MAIN  */}
      <main className="flex-1 flex flex-col p-6 gap-4">

        {/* TOP */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">VISION AI</h2>
          <p className="text-gray-400 text-sm">Powered by Gemini</p>
        </div>

        {/* CHAT AREA */}
        <div className="flex-1 bg-[#111636] rounded-2xl p-6 overflow-y-auto space-y-4 max-h-[65vh]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-[#1a1f4a] text-gray-200 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#1a1f4a] px-4 py-3 rounded-2xl rounded-bl-none text-sm text-gray-400">
                Thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* INPUT AREA */}
        <div className="flex gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about careers, salaries, skills..."
            rows={2}
            className="flex-1 px-4 py-3 rounded-xl bg-[#111636] outline-none resize-none text-sm"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition duration-300 disabled:opacity-50"
          >
            Send
          </button>
        </div>

      </main>
    </div>
  );
}

export default Chatbot;