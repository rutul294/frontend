"use client";
import React from "react";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";
import styles from "./login.module.css";

export default function LoginPage() {
  return (
    <div className={styles.wrapper}>
      {/* LEFT SECTION */}
      <div className={styles.leftBox}>
        <div className={styles.leftContent}>
          <div className={styles.logoCircle}>
            <span className={styles.stetho}>🩺</span>
          </div>
          <h1>Welcome to Aarogyadoot</h1>
          <p>Your Digital Health Companion for Rural India</p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className={styles.rightBox}>
        <div className={styles.formCard}>
          <h2>Welcome Back</h2>
          <p className={styles.subTitle}>
            Sign in to access your health dashboard
          </p>

          {/* EMAIL */}
          <div className={styles.inputGroup}>
            <Mail className={styles.icon} size={18} />
            <input type="text" placeholder="Enter your email or phone" />
          </div>

          {/* PASSWORD */}
          <div className={styles.inputGroup}>
            <Lock className={styles.icon} size={18} />
            <input type="password" placeholder="Enter your password" />
          </div>

          {/* REMEMBER + FORGOT */}
          <div className={styles.optionsRow}>
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button className={styles.loginBtn}>Login</button>

          <p className={styles.registerText}>
            Don't have an account? <Link href="/register">Register</Link>
          </p>

          <p className={styles.terms}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
