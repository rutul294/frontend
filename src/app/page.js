"use client";
import "./globals.css";
import "./home.css";
import ReadySection from "./components/hready/page.js";
import WhyChooseSection from "./components/whychooseag/page.js";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  // When user clicks "Start Symptom Check"
  // - If logged in -> go directly to /symptom
  // - If not logged in -> send to /login first
  const handleStartSymptom = () => {
    if (typeof window !== "undefined") {
      const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
      if (isLoggedIn) {
        router.push("/symptom");
        return;
      }
    }
    router.push("/login");
  };

  return (
    <main className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <button className="tag">Healthcare for Rural India</button>
          <h1>Your Digital Health</h1>
          <p>
            Bringing quality healthcare to rural communities through
            AI-powered diagnosis and expert doctor consultations. Get accurate
            health insights and connect with certified doctors from the comfort
            of your home.
          </p>

          <div className="hero-buttons">
            <button className="btn primary" onClick={handleStartSymptom}>
              Start Symptom Check →
            </button>
            <button
              className="btn secondary"
              onClick={() => router.push("/login")}
            >
              Login / Register
            </button>
          </div>

          <div className="stats">
            <div>
              <h3>10K+</h3>
              <p>Patients Served</p>
            </div>
            <div>
              <h3>500+</h3>
              <p>Expert Doctors</p>
            </div>
            <div>
              <h3>95%</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src="/image.png" alt="Doctor consultation" />
        </div>
      </section>

      <WhyChooseSection />
      <ReadySection />
    </main>
  );
}
