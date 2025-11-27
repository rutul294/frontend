"use client";

import { useState, useEffect } from "react";
import "./reports.css";
import { Upload, Video, MessageSquare, FileText } from "lucide-react";
import { useRouter } from "next/navigation";

export default function UploadReports() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [reportType, setReportType] = useState("");
  const [notes, setNotes] = useState("");

  // Guard: if user is not logged in, redirect them to login first
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isLoggedIn = window.localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
  
      window.localStorage.setItem("redirectAfterLogin", "/reports");
      router.push("/login");
    }
  }, [router]);

  const handleUpload = () => {
    alert("Report uploaded successfully! (Dummy Function)");
  };

  return (
    <div className="upload-container">

      {/* PAGE ICON */}
      <div className="top-icon">
        <div className="icon-circle">
          <Upload size={50} color="#0B8A62" />
        </div>
      </div>

      <h1 className="page-title">Upload Medical Reports</h1>
      <p className="subtitle">Securely store your medical documents in the cloud</p>

      <div className="upload-card">

        {/* FILE UPLOAD BOX */}
        <label className="file-drop">
          <div>
            <Upload size={40} color="#0B8A62" />
            <p className="upload-text">
              Click to upload <br /> or drag and drop
            </p>
            <span className="file-support">PDF, JPG or PNG (MAX. 10MB)</span>
          </div>

          <input
            type="file"
            className="file-input"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* SHOW SELECTED / UPLOADED FILE */}
        {file && (
          <div className="uploaded-file-box">
            <p className="uploaded-file-title">File selected</p>
            <p className="uploaded-file-name">{file.name}</p>
            {file.size && (
              <p className="uploaded-file-size">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            )}
          </div>
        )}

        {/* Report Type */}
        <div className="form-group">
          <label className="form-label">Report Type</label>
          <select
            className="select-input"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option>Select report type</option>
            <option>Blood Report</option>
            <option>X-Ray</option>
            <option>MRI Scan</option>
            <option>Prescription</option>
            <option>Other</option>
          </select>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label className="form-label">Additional Notes (Optional)</label>
          <textarea
            className="notes-input"
            placeholder="Add any relevant notes about this report…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>
        </div>

        {/* Upload Button */}
        <button className="upload-btn" onClick={handleUpload}>
          <Upload size={18} />
          Upload Report
        </button>

        {/* SECURITY NOTE */}
        <div className="security-box">
          <div className="security-header">
            <FileText size={18} color="#0b8a62" />
            <strong>Your Privacy is Protected</strong>
          </div>
          <p>
            All reports are encrypted and stored securely. Only you can access
            your medical documents.
          </p>
        </div>
      </div>

      {/* FLOATING RIGHT BUTTONS */}
      <div className="floating-buttons">
        <button className="float-btn" onClick={() => router.push('/video')}>
          <Video size={22} />
        </button>

        <button className="float-btn">
          <MessageSquare size={22} />
        </button>
      </div>

    </div>
  );
}
