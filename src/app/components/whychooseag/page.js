"use client";
import "./whychooseag.css";

export default function WhyChooseSection() {
  return (
    <section className="why-section">
      <h2>Why Choose Aarogyadoot?</h2>
      <p>
        We combine cutting-edge AI technology with expert medical care to
        provide accessible healthcare for everyone
      </p>

      <div className="why-cards">
        <div className="why-card">
          <h3>Consult Doctor</h3>
          <p>
            Connect with expert doctors online for instant medical consultation
          </p>
        </div>

        <div className="why-card">
          <h3>AI Health Advice</h3>
          <p>
            Get instant AI-powered health recommendations based on symptoms
          </p>
        </div>

        <div className="why-card">
          <h3>Access Reports</h3>
          <p>
            Store and access your medical records securely in the cloud
          </p>
        </div>
      </div>
    </section>
  );
}
