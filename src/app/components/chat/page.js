"use client";
import React from "react";
import "./chat.css";
import { Phone, Video, MoreVertical, Send } from "lucide-react";

export default function ChatPage({ doctor = null }) {
  const messages = [
    {
      id: 1,
      sender: "doctor",
      text: "Hello! I've reviewed your symptoms. How are you feeling today?",
      time: "10:30 AM",
    },
    {
      id: 2,
      sender: "user",
      text: "Hi Doctor, I'm feeling a bit better than yesterday. The fever has reduced.",
      time: "10:32 AM",
    },
    {
      id: 3,
      sender: "doctor",
      text: "That's good to hear! Are you taking the prescribed medications regularly?",
      time: "10:33 AM",
    },
    {
      id: 4,
      sender: "user",
      text: "Yes, I'm taking them as per your instructions.",
      time: "10:35 AM",
    },
    {
      id: 5,
      sender: "doctor",
      text: "Excellent. Continue the medication for another 3 days. If symptoms persist, we'll schedule a video consultation.",
      time: "10:36 AM",
    },
  ];

  const doctorName = doctor?.name || "Dr. Priya Sharma";
  const doctorSpeciality = doctor?.speciality || "General Physician";

  return (
    <div className="chat-container">
      {/* Top Header */}
      <div className="chat-header">
        <div>
          <h3>{doctorName}</h3>
          <p>{doctorSpeciality}</p>
        </div>

        <div className="chat-header-icons">
          <Phone size={20} />
          <Video size={20} />
          <MoreVertical size={20} />
        </div>
      </div>

      {/* Messages */}
      <div className="chat-body">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message ${msg.sender === "user" ? "right" : "left"}`}
          >
            <p className="msg-text">{msg.text}</p>
            <span className="msg-time">{msg.time}</span>
          </div>
        ))}
      </div>

      {/* Chat Input */}
      <div className="chat-input">
        <input type="text" placeholder="Type a message..." />
        <button><Send size={18} /></button>
      </div>
    </div>
  );
}
