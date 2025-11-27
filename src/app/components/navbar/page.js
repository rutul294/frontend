"use client";

import { useState, useEffect, useRef } from "react";
import "./navbar.css";
import Link from "next/link";
import { MdMenu, MdClose, MdPerson } from "react-icons/md";

export default function Navbar() {
  // Track whether the user is logged in (used to switch Login / Logout button)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Controls visibility of the small profile dropdown (only when logged in)
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Controls mobile navigation menu visibility
  const [mobileOpen, setMobileOpen] = useState(false);

  // Refs are used to detect clicks outside of these elements
  const userRef = useRef(null);
  const navRef = useRef(null);

  // On first render, read login state from localStorage so it persists after page reloads
  useEffect(() => {
    // `window` is only available in the browser, so we guard against SSR just in case
    if (typeof window === "undefined") return;

    const stored = window.localStorage.getItem("isLoggedIn");
    setIsLoggedIn(stored === "true");
  }, []);

  // Close dropdown and mobile nav when the user clicks outside the navbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close user dropdown if click is outside the user icon / menu
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      // Close mobile menu if clicking completely outside the navbar
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // When Logout is clicked: clear login state in React + localStorage
  const handleLogout = () => {
    setIsLoggedIn(false);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("isLoggedIn");
    }
    setUserMenuOpen(false);
  };

  return (
    <nav className="navbar" ref={navRef}>
      {/* Left side: logo / brand */}
      <div className="logo">
        <img src="/favicon.ico" alt="Aarogyadoot Logo" className="logo-icon" />
      </div>

      {/* Hamburger - visible on small screens only */}
      <button
        className="hamburger"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((s) => !s)}
      >
        {mobileOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
      </button>

      {/* Center navigation links */}
      <ul className={`nav-links ${mobileOpen ? "open" : ""}`}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/symptom">Symptom Checker</Link>
        </li>
        <li>
          <Link href="/predicton">Prediction</Link>
        </li>
        <li>
          <Link href="/reports">Reports</Link>
        </li>
      </ul>

      {/* Right side actions: Login or Logout + optional profile icon */}
      <div className="nav-icons">
        {/* When NOT logged in, show Login button that goes to /login */}
        {!isLoggedIn && (
          <Link href="/login" className="btn login-btn">
            Login
          </Link>
        )}

        {/* When logged in, show a Logout button */}
        {isLoggedIn && (
          <button className="btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

        {/* Profile icon + dropdown (like previous design) */}
        <div className="icon-container" ref={userRef}>
          <button
            className="user-btn"
            aria-haspopup="true"
            aria-expanded={userMenuOpen}
            onClick={() => setUserMenuOpen((prev) => !prev)}
          >
            <MdPerson className="user-avatar" />
          </button>
          {userMenuOpen && (
            <div className="dropdown-menu">
              {/* 1. Profile page */}
              <Link href="/my-account" className="dropdown-item">
                 Profile
              </Link>
              {/* 2. Login page */}
              <Link href="/login" className="dropdown-item">
                Login
              </Link>
              {/* 3. Register page */}
              <Link href="/register" className="dropdown-item">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
