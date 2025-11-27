"use client";

import "./hready.css";
import { useRouter } from "next/navigation";

export default function ReadySection() {
  const router = useRouter();

  // When user clicks "Get Started"
  // - If logged in -> go straight to symptom checker
  // - If not logged in -> send them to register/login first
  const handleGetStarted = () => {
    if (typeof window !== "undefined") {
      const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
      if (isLoggedIn) {
        router.push("/symptom");
        return;
      }
    }
    router.push("/register");
  };

  return (
    <section className="ready-section">
      <h2>Ready to Take Control of Your Health?</h2>
      <p>
        Join thousands of patients who trust Aarogyadoot for their healthcare
        needs. Book a consultation and start your health journey today.
      </p>
      <button
        className="get-started-btn"
        onClick={handleGetStarted}
      >
        Get Started
      </button>
    </section>
  );
}
