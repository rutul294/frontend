"use client";

import "./my-account.css";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Upload, Stethoscope, Activity, FileText } from "lucide-react";

export default function MyAccountPage() {
  const router = useRouter();

  // Simple route guard: only allow logged-in users to view profile
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      // remember that user wanted to visit profile page
      window.localStorage.setItem("redirectAfterLogin", "/my-account");
      router.push("/login");
    }
  }, [router]);

  const handleGoToSymptom = () => router.push("/symptom");
  const handleGoToPrediction = () => router.push("/predicton");
  const handleGoToReports = () => router.push("/reports");

  return (
    <main className="profile-page">
      <div className="profile-layout">
        {/* LEFT COLUMN: BASIC PROFILE CARD */}
        <section className="profile-card">
          <div className="profile-avatar-circle">
            <span className="profile-avatar-initial">A</span>
          </div>
          <h1 className="profile-name">Your Health Profile</h1>
          <p className="profile-tagline">
            Keep all your health information, reports and risk checks in one
            secure place.
          </p>

          <div className="profile-meta">
            <div className="profile-meta-item">
              <span className="meta-label">Status</span>
              <span className="meta-value success">Active</span>
            </div>
            <div className="profile-meta-item">
              <span className="meta-label">Member Since</span>
              <span className="meta-value">2025</span>
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <span className="stat-label">Symptom Checks</span>
              <span className="stat-value">—</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Predictions</span>
              <span className="stat-value">—</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Reports Stored</span>
              <span className="stat-value">—</span>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: QUICK ACTIONS + SECTIONS */}
        <section className="profile-main">
          <div className="profile-hero">
            <div>
              <h2>Welcome back to Aarogyadoot</h2>
              <p>
                Use the tools below to check your symptoms, submit health
                details for predictions, and upload important medical reports.
              </p>
            </div>
          </div>

          <div className="profile-actions-grid">
            <button className="action-card symptom" onClick={handleGoToSymptom}>
              <div className="action-icon">
                <Stethoscope size={22} />
              </div>
              <h3>AI Symptom Checker</h3>
              <p>Describe your symptoms and get fast AI-powered insights.</p>
              <span className="action-cta">Start check →</span>
            </button>

            <button
              className="action-card prediction"
              onClick={handleGoToPrediction}
            >
              <div className="action-icon">
                <Activity size={22} />
              </div>
              <h3>Health Risk Prediction</h3>
              <p>
                Fill in your health metrics to get a personalized risk
                assessment.
              </p>
              <span className="action-cta">Open form →</span>
            </button>

            <button className="action-card reports" onClick={handleGoToReports}>
              <div className="action-icon">
                <Upload size={22} />
              </div>
              <h3>Medical Reports</h3>
              <p>
                Upload and safely store prescriptions, lab results and scans.
              </p>
              <span className="action-cta">Manage reports →</span>
            </button>
          </div>

          <div className="profile-section">
            <h3 className="section-title">
              <FileText size={18} />
              Health summary
            </h3>
            <p className="section-text">
              As you use Aarogyadoot, your future symptom checks, health
              predictions and uploaded reports will appear here to help you and
              your doctor see the full picture of your health history.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}


