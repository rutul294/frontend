"use client";
import { useState } from "react";
import './doctor.css';
import { Star, X, Video, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import ChatPage from "../components/chat/page";

export default function DoctorsPage() {
  const router = useRouter();
  const [selectedSpeciality, setSelectedSpeciality] = useState("All");
  const [selectedAvailability, setSelectedAvailability] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctors = [
    {
      name: "Dr. Priya Sharma",
      speciality: "General Physician",
      experience: "12 years experience",
      rating: 4.8,
      reviews: 234,
      availability: "Available Now",
      languages: ["Hindi", "English"],
    },
    {
      name: "Dr. Rajesh Kumar",
      speciality: "Pediatrician",
      experience: "15 years experience",
      rating: 4.9,
      reviews: 312,
      availability: "Available Today",
      languages: ["Hindi", "English", "Bengali"],
    },
    {
      name: "Dr. Anjali Mehta",
      speciality: "Gynecologist",
      experience: "10 years experience",
      rating: 4.7,
      reviews: 198,
      availability: "Available Now",
      languages: ["Hindi", "English", "Gujarati"],
    },
    
    {
      name: "Dr. Sameer Verma",
      speciality: "Cardiologist",
      experience: "18 years experience",
      rating: 4.9,
      reviews: 410,
      availability: "Available Now",
      languages: ["English", "Hindi"],
    },
    {
      name: "Dr. Neha Kapoor",
      speciality: "Dermatologist",
      experience: "9 years experience",
      rating: 4.6,
      reviews: 165,
      availability: "Available Today",
      languages: ["English"],
    },
    {
      name: "Dr. Arvind Singh",
      speciality: "Orthopedic",
      experience: "14 years experience",
      rating: 4.8,
      reviews: 289,
      availability: "Available Now",
      languages: ["Hindi", "English"],
    },
    
  ];

  return (
    <div className="doctor-container">

      <h1 className="page-title">Consult Expert Doctors</h1>
      <p className="subtitle">
        Connect with qualified and experienced doctors for online consultations
      </p>

      {/* Filters */}
      <div className="filters">
        <select
          value={selectedSpeciality}
          onChange={(e) => setSelectedSpeciality(e.target.value)}
        >
          <option>All Specialties</option>
          <option>General Physician</option>
          <option>Pediatrician</option>
          <option>Gynecologist</option>
        </select>

        <select
          value={selectedAvailability}
          onChange={(e) => setSelectedAvailability(e.target.value)}
        >
          <option>All</option>
          <option>Available Now</option>
          <option>Available Today</option>
        </select>

        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
        >
          <option>All Languages</option>
          <option>Hindi</option>
          <option>English</option>
          <option>Bengali</option>
          <option>Gujarati</option>
        </select>
      </div>

      {/* Doctor Cards */}
      <div className="doctor-list">
        {doctors.map((doc, index) => (
          <div key={index} className="doctor-card">

            <h2 className="doctor-name">{doc.name}</h2>
            <p className="speciality">{doc.speciality}</p>
            <p className="experience">{doc.experience}</p>

            <p className="rating">
              <Star size={16} color="gold" />
              {doc.rating} ({doc.reviews} reviews)
            </p>

            <span className="availability">{doc.availability}</span>

            <div className="languages">
              {doc.languages.map((lang, i) => (
                <span key={i} className="lang-chip">{lang}</span>
              ))}
            </div>

            <button className="video-btn" onClick={() => router.push('/video')}>🎥 Video Consult</button>

            <div className="bottom-actions">
              <button className="chat-btn" onClick={() => {
                setSelectedDoctor(doc);
                setIsChatOpen(true);
              }}>💬 Chat</button>
              <button className="book-btn">📅 Book</button>
            </div>

          </div>
        ))}
      </div>

      {/* Chat Modal */}
      {isChatOpen && (
        <div className="chat-modal-overlay" onClick={() => setIsChatOpen(false)}>
          <div className="chat-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="chat-close-btn"
              onClick={() => setIsChatOpen(false)}
            >
              <X size={20} />
            </button>
            <ChatPage doctor={selectedDoctor} />
          </div>
        </div>
      )}

      {/* Floating Side Buttons */}
      <div className="floating-btns">
        <button className="video-btn" onClick={() => router.push('/video')}>
          <Video size={22} color="white" />
        </button>
        <button className="chat-btn">
          <MessageCircle size={22} color="white" />
        </button>
      </div>
    </div>
  );
}
