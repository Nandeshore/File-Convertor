"use client";
import { useState } from "react";

function Notification({ message, type, show }) {
  return (
    <div
      className={`notification ${type} ${show ? "show" : ""}`}
      style={{ position: "absolute", right: "-220px", top: "0", minWidth: "200px", zIndex: 10 }}
    >
      {message}
    </div>
  );
}

export default function Home() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState("png");
  const [filename, setFilename] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [notification, setNotification] = useState({ message: "", type: "", show: false });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!file) {
      setNotification({ message: "Please upload an image first.", type: "error", show: true });
      setTimeout(() => setNotification({ ...notification, show: false }), 2500);
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("format", format);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/convert", true);
    xhr.responseType = "blob";

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        setProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        const url = window.URL.createObjectURL(xhr.response);
        setDownloadUrl(url);
        setProgress(0);
        setNotification({ message: "Image converted successfully!", type: "success", show: true });
        setTimeout(() => setNotification({ ...notification, show: false }), 2500);
      } else {
        setNotification({ message: "Conversion failed.", type: "error", show: true });
        setTimeout(() => setNotification({ ...notification, show: false }), 2500);
      }
    };

    xhr.send(formData);
  }

  function handleManualDownload() {
    if (!downloadUrl) return;
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = filename ? `${filename}.${format}` : `converted.${format}`;
    a.click();
  }

  return (
    <>
      <header className="header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 2rem",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          zIndex: 100,
          background: darkMode ? "#1a2232" : "linear-gradient(90deg, #0070f3 0%, #00c6ff 100%)",
          color: "#fff",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          transition: "background 0.4s cubic-bezier(.4,0,.2,1)"
        }}
      >
        {/* Logo and catchy name */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img src="/favicon.ico" alt="logo" style={{ width: 36, height: 36, filter: darkMode ? "invert(1)" : "none" }} />
          <span style={{ fontWeight: 1000, fontSize: "1.35rem", letterSpacing: "1px", fontFamily: 'Arial Rounded MT Bold, Arial, sans-serif' }}>
            SnapConvertor
          </span>
        </div>
        {/* Settings icon aligned right */}
        <button
          aria-label="Settings" className="btn"
          style={{
            marginRight: "2px",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "2rem",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "color 0.2s"
          }}
          onClick={() => setSettingsOpen(true)}
        >
          <span role="img" aria-label="settings">⚙️</span>
        </button>
      </header>
      {/* Settings Panel */}
      <div
        className={`settings-panel${settingsOpen ? " open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: "320px",
          background: darkMode ? "#222a36" : "#f4f7fa",
          color: darkMode ? "#fff" : "#222a36",
          boxShadow: "-2px 0 16px rgba(0,0,0,0.12)",
          transform: settingsOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(.4,0,.2,1)",
          zIndex: 30,
          padding: "2rem 1.5rem"
        }}
      >
        <button
          aria-label="Close Settings"
          style={{ background: "none", border: "none", fontSize: "1.5rem", position: "absolute", top: 18, right: 18, cursor: "pointer", color: darkMode ? "#fff" : "#222a36" }}
          onClick={() => setSettingsOpen(false)}
        >
          ×
        </button>
        <h2 style={{ marginTop: "2.5rem", marginBottom: "2rem", fontWeight: 700 }}>Settings</h2>
        <div style={{ marginBottom: "2rem" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.7rem", fontWeight: 500 }}>
            <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
            Dark Mode
          </label>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "1.1rem" }}>
          <li style={{ marginBottom: "1.2rem" }}><a href="#terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</a></li>
          <li style={{ marginBottom: "1.2rem" }}><a href="#privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy & Policy</a></li>
          <li style={{ marginBottom: "1.2rem" }}><a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a></li>
          <li><a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a></li>
        </ul>
      </div>
      <main style={{ position: "relative", background: darkMode ? "#222a36" : undefined, color: darkMode ? "#fff" : undefined, paddingTop: "90px" }}>
        <h1>Image Converter</h1>
        <form onSubmit={handleSubmit}>
          <label className="drop" id="drop">
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <div>
              <h3>📄 Drop your image here or click to upload</h3>
            </div>
          </label>

          {/* Format Dropdown and label aligned */}
          <div style={{ display: "flex", alignItems: "end", gap: "0.5rem", justifyContent: "center" }}>
            <h4 style={{ margin: 0 }}>Convert to:</h4>
            <select className="op" value={format} onChange={(e) => setFormat(e.target.value)}>
              <option value="png">PNG</option>
              <option value="jpg">JPG</option>
            </select>
          </div>

          {/* Custom filename input */}
          <input
            type="text"
            placeholder="Filename (optional)"
            value={filename}
            disabled={!file}
            style={{
              cursor: !file ? "not-allowed" : "pointer",
              opacity: !file ? 0.7 : 1,
              transition: "background 0.2s, opacity 0.2s"
            }}
            onChange={e => setFilename(e.target.value.replace(/\.[^/.]+$/, ""))}
          />

          <div style={{ position: "relative", display: "inline-block" }}>
            <button className="btn1" type="submit" disabled={!file} style={{
              background: !file ? "#b3c2d6" : "#0070f3",
              color: !file ? "#fff" : "white",
              cursor: !file ? "not-allowed" : "pointer",
              opacity: !file ? 0.7 : 1,
              transition: "background 0.2s, opacity 0.2s"
            }}>Convert</button>
            <Notification message={notification.message} type={notification.type} show={notification.show} />
          </div>
        </form>

        {/* Progress bar */}
        {progress > 0 && (
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}%` }}>
              {progress}%
            </div>
          </div>
        )}

        {/* Manual download button */}
        {downloadUrl && (
          <button style={{ marginTop: "1rem" }} type="button" onClick={handleManualDownload}>
            Download Converted Image
          </button>
        )}
      </main>
    </>
  );
}