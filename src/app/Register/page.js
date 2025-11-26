"use client";
import React from "react";
import styles from "./register.module.css";
import { Mail, Lock, User, Phone } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className={styles.wrapper}>
      {/* LEFT SIDE */}
      <div className={styles.leftBox}>
        <div className={styles.leftContent}>
          <div className={styles.logoCircle}>
            <span className={styles.stetho}>🩺</span>
          </div>
          <h1>Welcome to Aarogyadoot</h1>
          <p>Your Digital Health Companion for Rural India</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles.rightBox}>
        <div className={styles.formCard}>
          <h2>Create Account</h2>
          <p className={styles.subTitle}>
            Join thousands of patients on Aarogyadoot
          </p>

          {/* FULL NAME */}
          <div className={styles.inputGroup}>
            <User className={styles.icon} size={18} />
            <input type="text" placeholder="Enter your full name" />
          </div>

          {/* EMAIL / PHONE */}
          <div className={styles.inputGroup}>
            <Mail className={styles.icon} size={18} />
            <input type="text" placeholder="Enter your email or phone" />
          </div>

          {/* PHONE NUMBER */}
          <div className={styles.inputGroup}>
            <Phone className={styles.icon} size={18} />
            <input type="text" placeholder="Enter your phone number" />
          </div>

          {/* PASSWORD */}
          <div className={styles.inputGroup}>
            <Lock className={styles.icon} size={18} />
            <input type="password" placeholder="Enter your password" />
          </div>

          <button className={styles.loginBtn}>Create Account</button>

          <p className={styles.registerText}>
            Already have an account? <a href="/login">Sign In</a>
          </p>

          <p className={styles.terms}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
