"use client";

import "./hready.css";
import { useRouter } from "next/navigation";

export default function ReadySection() {
  const router = useRouter();

  return (
    <section className="ready-section">
      <h2>Ready to Take Control of Your Health?</h2>
      <p>
        Join thousands of patients who trust Aarogyadoot for their healthcare
        needs. Book a consultation and start your health journey today.
      </p>
      <button
        className="get-started-btn"
        onClick={() => router.push("/register")}
      >
        Get Started
      </button>
    </section>
  );
}
