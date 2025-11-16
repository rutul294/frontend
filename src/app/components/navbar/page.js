"use client";
import { useState, useEffect, useRef } from "react";
import "./navbar.css";
import Link from "next/link";
import { MdSettings, MdMenu, MdClose } from "react-icons/md";
import { MdPerson } from "react-icons/md";


export default function Navbar() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const settingsRef = useRef(null);
  const userRef = useRef(null);
  const navRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target)
      ) {
        setSettingsOpen(false);
      }
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      // Close mobile menu if clicking outside the nav
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mobile menu state
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="navbar" ref={navRef}>
      <div className="logo">
        <img src="/favicon.ico" alt="Aarogyadoot Logo" className="logo-icon" />
        Aarogyadoot
      </div>

      {/* Hamburger - visible on small screens */}
      <button
        className="hamburger"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((s) => !s)}
      >
        {mobileOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
      </button>

      <ul className={`nav-links ${mobileOpen ? "open" : ""}`}>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/symptom">Symptom Checker</Link></li>
        {/* fixed route to match project folder name (shedual) */}
        <li><Link href="/shedual">Schedule</Link></li>
        <li><Link href="/Doctors">Doctors</Link></li>
        <li><Link href="/reports">Reports</Link></li>
      </ul>

      <div className="nav-icons">
      

        {/* Settings Dropdown */}
        <div className="icon-container" ref={settingsRef}>
          <button
            className="icon-btn"
            aria-haspopup="true"
            aria-expanded={settingsOpen}
            onClick={() => {
              setSettingsOpen((prev) => !prev);
              setUserMenuOpen(false);
            }}
          >
            <MdSettings className="icon" />
          </button>
          {settingsOpen && (
            <div className="dropdown-menu">
              <Link href="/profile" className="dropdown-item">👤 Profile</Link>
              <Link href="/login" className="dropdown-item">➡️ Login</Link>
              <Link href="/logout" className="dropdown-item">↪️ Logout</Link>
            </div>
          )}
        </div>

        {/* User Dropdown */}
        <div className="icon-container" ref={userRef}>
          <button
            className="user-btn"
            aria-haspopup="true"
            aria-expanded={userMenuOpen}
            onClick={() => {
              setUserMenuOpen((prev) => !prev);
              setSettingsOpen(false);
            }}
          >
            <MdPerson className="user-avatar" />
          </button>
          {userMenuOpen && (
            <div className="dropdown-menu">
              <Link href="/my-account" className="dropdown-item">👤 My Account</Link>
              <Link href="/settings" className="dropdown-item">⚙️ Settings</Link>
              <Link href="/logout" className="dropdown-item">↪️ Logout</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
