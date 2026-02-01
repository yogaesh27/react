import './style.css';
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

function Download() {
  const [image, setImage] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    const lastUpload = JSON.parse(localStorage.getItem("lastUpload"));
    if (lastUpload) {
      setImage(lastUpload.image || "");
      setText(lastUpload.text || "");
    }
  }, []);

  const handleCopy = () => {
    if (!text) return alert("No text to copy!");
    navigator.clipboard.writeText(text);
    alert("Text copied to clipboard!");
  };

  const handleDownload = () => {
    if (!text) return alert("No text to download!");
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "recognized_text.txt";
    link.click();
  };

  return (
    <div className="recognition-container">
      <nav className="recognition-navbar">
        <div className="navbar-container">
          <div className="logo">ScriptSense</div>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/upload">Upload</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </nav>

      <div className="recognition-content">
        <h1>Handwriting Recognition Results</h1>

        <div className="recognition-grid">
          {/* Original Handwriting */}
          <div className="recognition-card">
            <h3>Original Handwriting Sample</h3>
            <p>This is the uploaded image of the handwritten document.</p>
            <div className="image-container">
              {image ? (
                <img src={image} alt="Handwriting Sample" />
              ) : (
                <p style={{ color: "#888" }}>No image uploaded</p>
              )}
            </div>
          </div>

          {/* Recognized Text */}
          <div className="recognition-card">
            <h3>Recognized Digital Text</h3>
            <p>The AI-generated digital text from your handwriting.</p>
            <div className="text-container">
              <textarea
                readOnly
                value={text}
                rows={10}
                style={{ width: "100%", resize: "vertical" }}
              />
              <button className="copy-btn" onClick={handleCopy}>🗒️ Copy</button>
            </div>

            <div className="action-buttons" style={{ marginTop: "1rem" }}>
              <button className="download-btn" onClick={handleDownload}>Download Text</button>
              <Link to="/upload">
                <button className="reupload-btn">Re-upload New Sample</button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <footer className="recognition-footer">
        <div className="footer-grid">
          <div>
            <h4>ScriptSense</h4>
            <p>Revolutionizing handwriting recognition with cutting-edge AI.</p>
            <p>© 2025 ScriptSense. All rights reserved.</p>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/upload">Upload</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Download;