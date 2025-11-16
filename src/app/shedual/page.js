"use client";
import React, { useEffect, useState } from "react";
import './shedual.css';
import { FiVideo, FiMessageCircle } from "react-icons/fi";
import { CalendarDays, Clock, Star, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ScheduleAppointment() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState("Today");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  

  const dates = [
    { label: "Today", date: 25 },
    { label: "Monday", date: 26 },
    { label: "Tuesday", date: 27 },
    { label: "Wednesday", date: 28 },
    { label: "Thursday", date: 29 },
    { label: "Friday", date: 30 },
  ];

  // 🔥 Simulated API call
  useEffect(() => {
    async function fetchDoctors() {
      setLoading(true);
      const data = [
        {
          id: 1,
          name: "Dr. Priya Sharma",
          speciality: "General Physician",
          rating: 4.8,
          experience: "12 years",
          fee: 500,
          timeSlots: ["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"],
        },
        {
          id: 2,
          name: "Dr. Arjun Mehta",
          speciality: "Cardiologist",
          rating: 4.9,
          experience: "10 years",
          fee: 800,
          timeSlots: ["9:00 AM", "1:00 PM", "3:30 PM", "6:00 PM"],
        },

        {
          id: 3,
          name: "Dr. Anjali Mehta",
          speciality: "Gynecologist",
          rating: 4.7,
          experience: "10 years",
          fee: 550,
          timeSlots: ["11:00 AM", "1:00 PM", "3:30 PM", "6:00 PM"],
        },
      ];
    
    
      setTimeout(() => {
        setDoctors(data);
        setLoading(false);
      }, 700);
    }

    fetchDoctors();
  }, []);

  // 🧠 Confirm Appointment
  const handleConfirm = () => {
    if (selectedDoctor && selectedTime) {
      setConfirmed(true);
      setTimeout(() => {
        alert(
          `✅ Appointment confirmed with ${selectedDoctor.name} on ${selectedDate} at ${selectedTime}`
        );
      }, 400);
    } else {
      alert("Please select a doctor and time slot!");
    }
  };

  return (
    <div className="schedule-container">
      <h1 className="title">Schedule Appointment</h1>
      <p className="subtitle">Choose your preferred date, time, and doctor</p>

      {/* Select Date Section */}
      <div className="card">
        <h2 className="section-title">
          <CalendarDays size={20} className="icon" /> Select Date
        </h2>
        <div className="date-options">
          {dates.map((d) => (
            <button
              key={d.date}
              className={`date-btn ${
                selectedDate === d.label ? "active" : ""
              }`}
              onClick={() => {
                setSelectedDate(d.label);
                setConfirmed(false);
              }}
            >
              <span>{d.label}</span>
              <strong>{d.date}</strong>
            </button>
          ))}
        </div>
      </div>

      {/* Doctor List */}

      {/* Featured doctor card removed as requested. */}
      {loading ? (
        <div className="loading">Loading doctors...</div>
      ) : (
        doctors.map((doc) => (
          <div
            key={doc.id}
            className={`card doctor-card ${
              selectedDoctor?.id === doc.id ? "selected-doctor" : ""
            }`}
            onClick={() => {
              setSelectedDoctor(doc);
              setSelectedTime(null);
              setConfirmed(false);
            }}
          >
            <div className="doctor-info">
              <div>
                <h3 className="doctor-name">{doc.name}</h3>
                <p className="speciality">{doc.speciality}</p>
                <p className="rating">
                  <Star size={16} color="#fbbf24" fill="#fbbf24" />{" "}
                  {doc.rating} · {doc.experience}
                </p>
              </div>
              <div className="price">₹ {doc.fee}</div>
            </div>

            {selectedDoctor?.id === doc.id && (
              <>
                <div className="time-slots">
                  <Clock size={18} className="icon" />
                  <span>Available Time Slots</span>
                </div>
                <div className="slots">
                  {doc.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      className={`slot-btn ${
                        selectedTime === slot ? "active-slot" : ""
                      }`}
                      onClick={() => setSelectedTime(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ))
      )}

      {/* Confirm Button */}
      {selectedDoctor && selectedTime && (
        <div className="confirm-container">
          <button
            className={`confirm-btn ${confirmed ? "confirmed" : ""}`}
            onClick={handleConfirm}
          >
            {confirmed ? (
              <>
                <CheckCircle size={18} /> Confirmed
              </>
            ) : (
              "Confirm Appointment"
            )}
          </button>
        </div>



      )}

    
      <div className="floating-btns">
              <button className="video-btn" onClick={() => router.push('/video')}>
                <FiVideo size={22} color="white" />
              </button>
              <button className="chat-btn">
                <FiMessageCircle size={22} color="white" />
              </button>
            </div>
    </div>
  );
}
