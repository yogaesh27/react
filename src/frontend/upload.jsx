import './style.css';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

function Upload() {
  const [preview, setPreview] = useState(null);
  const [fileInfo, setFileInfo] = useState(null);
  const navigate = useNavigate();

  // Handle file selection
  const handleFileChange = (file) => {
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFileInfo({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        file: file
      });
    }
  };

  // Drag & drop handlers
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // Submit file to server
  const handleSubmit = async () => {
    if (!fileInfo?.file) {
      alert("Please select an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", fileInfo.file);

    try {
      const res = await fetch("http://localhost:3001/trocr", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("lastUpload", JSON.stringify({
          image: preview,
          text: data.text
        }));
        navigate("/download");
      } else {
        alert(data.message || "OCR processing failed");
      }
    } catch (err) {
      console.error("Error sending image:", err);
      alert("Error sending image to server");
    }
  };

  return (
    <div className="upload-container">
      <nav className="upload-navbar">
        <div className="container">
          <div className="logo">ScriptSense</div>
          <div className="nav-links"></div>
        </div>
      </nav>

      <div className="upload-content">
        <h1>Upload Your Handwriting or Draw It</h1>
        <p>
          Choose how you want to input your handwriting for recognition. You can either upload an image file
          or draw directly on our digital canvas.
        </p>

        <div className="upload-grid upload-grid-2">
          <div 
            className="upload-card" 
            onDrop={handleDrop} 
            onDragOver={handleDragOver}
          >
            <h3>Upload Handwriting Image</h3>
            <p>
              Drag and drop your image file here or click to browse. Supported formats: PNG, JPG, JPEG.
            </p>

            <input
              type="file"
              id="fileinput"
              hidden
              accept="image/*"
              onChange={(e) => handleFileChange(e.target.files[0])}
            />

            {preview ? (
              <div className="upload-box" style={{ position: "relative" }}>
                <button
                  className="close-preview"
                  onClick={() => {
                    setPreview(null);
                    setFileInfo(null);
                    document.getElementById("fileinput").value = "";
                  }}
                >
                  ✕
                </button>

                <img src={preview} alt="preview" className="preview-full" />

                <div className="file-details">
                  <p><strong>Name:</strong> {fileInfo?.name}</p>
                  <p><strong>Size:</strong> {fileInfo?.size}</p>
                </div>
              </div>
            ) : (
              <div className="upload-box">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v9m0-9l-3 3m3-3l3 3" />
                </svg>
                <p>Drag & drop your image here</p>
                <button
                  className="upload-btn"
                  onClick={() => document.getElementById("fileinput").click()}
                >
                  Browse Files
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Handwriting
          </button>
        </div>
      </div>

      <footer className="upload-footer">
        <div className="footer-grid footer-grid-3">
          <div>
            <h4>ScriptSense</h4>
            <p>Revolutionizing handwriting recognition with cutting-edge AI.</p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/upload">Upload</a></li>
              <li><a href="/download">Download</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          ©️ 2025 ScriptSense. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Upload;