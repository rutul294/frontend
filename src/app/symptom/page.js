"use client";
import { useState, useEffect } from "react";
import { FiVideo, FiMessageCircle } from "react-icons/fi";
import "./symptom.css";
import { useRouter } from "next/navigation";

export default function AISymptomChecker() {
  const router = useRouter();

  // Simple route guard: if user is not logged in, redirect to /login
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [router]);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I'm your AI health assistant. Please describe your symptoms, and I'll help provide a preliminary assessment. Remember, this is not a substitute for professional medical advice.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { sender: "user", text: input },
      { sender: "ai", text: generateDummyReply(input) },
    ];

    setMessages(newMessages);
    setInput("");
  };

  const generateDummyReply = (userInput) => {
    return `Thanks for sharing. Based on your symptoms (“${userInput}”), it might be a common issue. However, please consult a doctor for an accurate diagnosis.`;
  };

  return (
    <div className="ai-symptom-container">
      <h2 className="title">🩺 AI Symptom Checker</h2>
      <p className="subtitle">
        Chat with our AI to get preliminary health insights
      </p>

      <div className="chat-box">
        <div className="chat-area">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.sender === "ai" ? "ai" : "user"}`}
            >
              <div className="msg-text">{msg.text}</div>
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Describe your symptoms..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>➤</button>
        </div>

        <p className="disclaimer">
          This is not medical advice. Always consult a doctor for proper
          diagnosis.
        </p>
      </div>

      <div className="consult-section">
        <p>Need to talk to a doctor?</p>
        <button className="consult-btn">Consult Expert Doctors</button>
      </div>

      {/* Floating buttons */}
      <div className="floating-btns">
        <button className="video-btn" onClick={() => router.push("/video")}>
          <FiVideo size={22} color="white" />
        </button>
        <button className="chat-btn">
          <FiMessageCircle size={22} color="white" />
        </button>
      </div>
    </div>
  );
}

