"use client";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState("png");
  const [filename, setFilename] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!file) return;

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
    <main>
      <h1>Image Converter</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        {/* Format Dropdown */}
        <select value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="png">PNG</option>
          <option value="jpg">JPG</option>
        </select>

        {/* Custom filename input */}
        <input
          type="text"
          placeholder="Custom filename (optional)"
          value={filename}
          onChange={e => setFilename(e.target.value.replace(/\.[^/.]+$/, ""))}
        />

        <button type="submit">Convert</button>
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