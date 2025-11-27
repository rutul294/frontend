"use client";

import "../login/login.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = (event) => {
    event.preventDefault();
    // Simple demo signup: mark user as logged in so navbar shows Logout
    if (typeof window !== "undefined") {
      window.localStorage.setItem("isLoggedIn", "true");
      // If we have a stored redirect page, go back there after registration
      const redirectPath = window.localStorage.getItem("redirectAfterLogin");
      if (redirectPath) {
        window.localStorage.removeItem("redirectAfterLogin");
        router.push(redirectPath);
        return;
      }
    }
    // Default: Redirect to symptom checker (or dashboard) after registration
    router.push("/symptom");
  };

  return (
    <main className="login-page">
      {/* Left welcome panel */}
      <section className="login-left">
        <div className="login-left-content">
          <div className="logo-circle">
            <span className="stethoscope-icon">🩺</span>
          </div>
          <h1 className="welcome-title">Join Aarogyadoot</h1>
          <p className="welcome-subtitle">
            Create your account and start your digital health journey.
          </p>
        </div>
      </section>

      {/* Right form panel */}
      <section className="login-right">
        <div className="login-card">
          <h2 className="card-title">Create Account</h2>
          <p className="card-subtitle">
            Sign up to access your personalised health dashboard
          </p>

          <form className="login-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <div className="input-wrapper">
                <span className="input-icon">✉️</span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone
              </label>
              <div className="input-wrapper">
                <span className="input-icon">📱</span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <button type="submit" className="primary-btn">
              Create account
            </button>
          </form>

          <p className="register-text">
            Already have an account?{" "}
            <Link href="/login" className="register-link">
              Login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}


