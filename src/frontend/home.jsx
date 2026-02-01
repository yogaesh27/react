
import "./style.css";
import {  FaFileUpload, FaBrain, FaFileAlt, FaCheckCircle, FaGlobe, FaLock, FaPuzzlePiece, FaBolt, FaEnvelope } from "react-icons/fa";

function Home() {
  return (
    <div className="app">
      <section className="hero">
        <div className="hero-text">
          <h1>Transform Your Handwriting into Digital Text Instantly</h1>
          <p>
            Experience the future of note-taking with ScriptSense. Our advanced AI converts handwritten notes,
            documents, and scanned pages into editable digital text with unmatched accuracy and speed.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={()=>{
              window.location.href="/upload"
            }}>Get Started Now</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="./HD wallpaper_ black fountain pen, paper, leaf, line, handwriting, text, document.jpeg" alt="Illustration"/>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="how">
        <h2>How ScriptSense Works</h2>
        <div className="how-cards">
          <div className="card">
            <FaFileUpload size={30} color="#007bff" />
            <h3>1. Upload </h3>
            <p>Easily upload handwritten notes or draw directly on our canvas for instant recognition.</p>
          </div>
          <div className="card">
            <FaBrain size={30} color="#007bff" />
            <h3>2. AI Recognition</h3>
            <p>Our deep-learning-powered AI recognizes handwriting and converts it into digital text.</p>
          </div>
          <div className="card">
            <FaFileAlt size={30} color="#007bff" />
            <h3>3. Get Your Text!</h3>
            <p>Download, copy, or share your digitized text anywhere with complete accuracy and efficiency.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features">
        <h2>Key Features That Set Us Apart</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <FaCheckCircle size={25} color="#007bff" />
            <h3>High Accuracy</h3>
            <p>Leverage powerful AI models for precise handwriting-to-text conversion.</p>
          </div>
          <div className="feature-card">
            <FaGlobe size={25} color="#007bff" />
            <h3>Multi-Language Support</h3>
            <p>Recognizes handwriting in multiple languages effortlessly.</p>
          </div>
          <div className="feature-card">
            <FaBolt size={25} color="#007bff" />
            <h3>Instant Conversion</h3>
            <p>Real-time text conversion and export for ultimate productivity.</p>
          </div>
          <div className="feature-card">
            <FaPuzzlePiece size={25} color="#007bff" />
            <h3>Versatile Input</h3>
            <p>Supports both handwritten uploads and direct drawing formats.</p>
          </div>
          <div className="feature-card">
            <FaLock size={25} color="#007bff" />
            <h3>Secure Processing</h3>
            <p>Data handled securely with strict privacy protocols.</p>
          </div>
          <div className="feature-card">
            <FaEnvelope size={25} color="#007bff" />
            <h3>Easy Integration</h3>
            <p>Easily integrates into your favorite note-taking tools.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Digitize Your World?</h2>
        <p>
          Join thousands of users who are streamlining their workflow with ScriptSense.
          It’s fast, accurate, and incredibly easy to use.
        </p>
        <button className="cta-btn" onClick={()=>{
          window.location.href="/upload"
        }}>Start Recognizing Handwriting</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <h3>ScriptSense</h3>
            <p>Revolutionizing handwriting capture and recognition.</p>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul>
              <li>How It Works</li>
              <li>Features</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <p className="footer-bottom">Made with 💜 by Yogaesh</p>
      </footer>
    </div>
  );
}

export default Home;