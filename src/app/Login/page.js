"use client";

import "./login.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (event) => {
    event.preventDefault();
    // Simple demo login: store logged-in state in localStorage
    if (typeof window !== "undefined") {
      window.localStorage.setItem("isLoggedIn", "true");
      // If we have a stored redirect page, go back there after login
      const redirectPath = window.localStorage.getItem("redirectAfterLogin");
      if (redirectPath) {
        window.localStorage.removeItem("redirectAfterLogin");
        router.push(redirectPath);
        return;
      }
    }
    // Default: Redirect to symptom checker (or dashboard) after login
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
          <h1 className="welcome-title">Welcome to Aarogyadoot</h1>
          <p className="welcome-subtitle">
            Your Digital Health Companion for Rural India
          </p>
        </div>
      </section>

      {/* Right form panel */}
      <section className="login-right">
        <div className="login-card">
          <h2 className="card-title">Welcome Back</h2>
          <p className="card-subtitle">
            Sign in to access your health dashboard
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email or Phone
              </label>
              <div className="input-wrapper">
                <span className="input-icon">✉️</span>
                <input
                  id="email"
                  name="email"
                  type="text"
                  placeholder="Enter your email or phone"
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
                  placeholder="Enter your password"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-meta">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button type="button" className="link-button">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="primary-btn">
              Sign in
            </button>
          </form>

          <p className="register-text">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="register-link">
              Register
            </Link>
          </p>

          <p className="terms-text">
            By continuing, you agree to our{" "}
            <Link href="#" className="terms-link">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="terms-link">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}

