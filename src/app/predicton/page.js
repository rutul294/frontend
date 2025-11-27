"use client";
import "./predicton.css";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

function HealthForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        fullName: "",
        age: "",
        gender: "",
        height: "",
        weight: "",
        bmi: "",
        bloodPressure: "",
        glucose: "",
        cholesterol: "",
        smoking: "",
        exercise: "",
    });

    // Guard: if user is not logged in, send them to login first
    useEffect(() => {
        if (typeof window === "undefined") return;
        const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
        if (!isLoggedIn) {
            // remember that user wanted to visit prediction page
            window.localStorage.setItem("redirectAfterLogin", "/predicton");
            router.push("/login");
        }
    }, [router]);

    useEffect(() => {
        const { height, weight } = formData;
        if (height && weight) {
            const bmiValue = (weight / ((height / 100) ** 2)).toFixed(2);
            setFormData((prev) => ({ ...prev, bmi: bmiValue }));
        }
    }, [formData.height, formData.weight]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Prediction Submitted!");
    };

    return (
        <div className="prediction-page-wrapper">
        <div className="form-container">
            <h1 className="form-title">Health Risk Prediction</h1>
            <p className="form-subtitle">
                Enter your health information to get your personalized risk assessment
            </p>

            <form className="health-form" onSubmit={handleSubmit}>
                <fieldset>
                    <legend>Personal Information</legend>
                    <div className="form-grid">
                        <div>
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required />
                        </div>
                        <div>
                            <label>Age</label>
                            <input
                                type="number"
                                name="age"
                                placeholder="Your age"
                                value={formData.age}
                                onChange={handleChange}
                                required />
                        </div>
                        <div>
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label>Height (cm)</label>
                            <input
                                type="number"
                                name="height"
                                placeholder="Height in cm"
                                value={formData.height}
                                onChange={handleChange}
                                required />
                        </div>
                        <div>
                            <label>Weight (kg)</label>
                            <input
                                type="number"
                                name="weight"
                                placeholder="Weight in kg"
                                value={formData.weight}
                                onChange={handleChange}
                                required />
                        </div>
                        <div>
                            <label>BMI (Auto-calculated)</label>
                            <input type="text" name="bmi" value={formData.bmi} readOnly />
                        </div>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Health Metrics</legend>
                    <div className="form-grid">
                        <div>
                            <label>Blood Pressure (e.g., 120/80)</label>
                            <input
                                type="text"
                                name="bloodPressure"
                                placeholder="120/80"
                                value={formData.bloodPressure}
                                onChange={handleChange} />
                        </div>
                        <div>
                            <label>Glucose Level (mg/dL)</label>
                            <input
                                type="number"
                                name="glucose"
                                placeholder="e.g., 100"
                                value={formData.glucose}
                                onChange={handleChange} />
                        </div>
                        {/* <div>
                            <label>Cholesterol (mg/dL)</label>
                            <input
                                type="number"
                                name="cholesterol"
                                placeholder="e.g., 200"
                                value={formData.cholesterol}
                                onChange={handleChange} />
                        </div> */}
                        <div>
                            <label>Smoking Habit</label>
                            <select
                                name="smoking"
                                value={formData.smoking}
                                onChange={handleChange}
                            >
                                <option value="">Select option</option>
                                <option value="non-smoker">Non-smoker</option>
                                <option value="occasional">Occasional</option>
                                <option value="regular">Regular</option>
                            </select>
                        </div>
                        <div>
                            <label>Exercise Frequency</label>
                            <select
                                name="exercise"
                                value={formData.exercise}
                                onChange={handleChange}
                            >
                                <option value="">Select frequency</option>
                                <option value="none">Rarely</option>
                                <option value="sometimes">1-2 times a week</option>
                                <option value="often">3-5 times a week</option>
                                <option value="daily">Daily</option>
                            </select>
                        </div>
                    </div>
                </fieldset>

                <button type="submit" className="submit-btn">
                    Predict My Risk
                </button>
            </form>
        </div>
        </div>
    );
}

export default HealthForm;
