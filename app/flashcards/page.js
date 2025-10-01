import './main.css'

export default function Flashcards() {
  return (
    <main className="container">
      <div className="container">
        <header>
          <div className="logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              <path d="M12 2.5c5.247 0 9.5 4.253 9.5 9.5s-4.253 9.5-9.5 9.5S2.5 17.247 2.5 12 6.753 2.5 12 2.5Zm0 3a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z" stroke="url(#g)" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="2.5" fill="url(#g)" />
            </svg>
            <div className="brand">PDF Summarizer</div>
            <span className="badge">Private · Offline</span>
          </div>
          <div className="pill">No uploads • Runs on-device</div>
        </header>

        <section className="hero">
          <h1>Turn Long PDFs into Clear Summaries—Fast.</h1>
          <p>Drop a PDF below. Pick summary length. Get keywords. Copy or download instantly. All processing stays in your browser.</p>
        </section>

        <div className="grid">
          <div className="panel uploader">
            <label className="drop" id="drop">
              <input type="file" id="file" accept="application/pdf" />
              <div>
                <h3>📄 Drop your PDF here or click to upload</h3>
                <div className="hint">Max ~50–100 pages recommended for best speed. You can summarize again with different lengths.</div>
              </div>
            </label>

            <div className="controls">
              <div className="control">
                <label for="ratio">Summary Length</label>
                <input type="range" min="10" max="60" value="30" id="ratio" />
                <div className="hint">Keeps the top <span id="ratioVal">30</span>% of the most informative sentences.</div>
              </div>
              <div className="control">
                <label>Options</label>
                <div className="switch"><input type="checkbox" id="dedupe" checked /> <span>De-duplicate similar sentences</span></div>
                <div className="switch"><input type="checkbox" id="keepHeadings" checked/> <span>Preserve obvious headings</span></div>
              </div>
            </div>

            <div className="actions">
              <button className="btn primary" id="summarizeBtn">Summarize PDF</button>
              <span className="loader" id="loader"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Processing…</span>
              <button className="btn ghost" id="copyBtn" disabled>Copy Summary</button>
              <button className="btn ghost" id="downloadBtn" disabled>Download .txt</button>
              <button className="btn success" id="clearBtn">Clear</button>
            </div>
          </div>

          <div className="panel output">
            <div className="section">
              <h3>Summary</h3>
              <div id="summary" className="text">Upload a PDF and click <em>Summarize</em>.</div>
            </div>
            <div className="section">
              <h3>Top Keywords</h3>
              <div id="keywords" className="text">—</div>
            </div>
            <div className="section">
              <h3>Details</h3>
              <div className="meta" id="meta">No file loaded.</div>
            </div>
          </div>
        </div>

        <footer>
          Built for speed, privacy, and clarity. Ideal for students, researchers, and busy professionals.
        </footer>
      </div>
    </main>
  );
}
