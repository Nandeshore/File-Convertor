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
    <main style={{ position: "relative", paddingTop: "90px" }}>
      <h1>Image Converter</h1>
      <form onSubmit={handleSubmit}>
        <label className="drop" id="drop">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <div>
            <h3>📄 Drop your image here or click to upload</h3>
          </div>
        </label>

        {/* Format Dropdown and label aligned */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", justifyContent: "center", marginBottom: "0.5rem" }}>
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
  );
}