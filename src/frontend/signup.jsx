import React, { useState } from "react";
import "./style.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [sending, setSending] = useState(false); // prevent double click

  // Send OTP to backend
  const sendOtp = async () => {
    if (!email) {
      alert("Please enter your email!");
      return;
    }
    if (sending) return; // prevent multiple clicks
    setSending(true);

    try {
      const res = await fetch("http://localhost:3001/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setOtpSent(true);
        alert(`OTP sent to ${email}`);
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending OTP");
    } finally {
      setSending(false);
    }
  };

  // Handle signup after OTP verification
  const handleSignup = async () => {
    if (!otp) {
      alert("Please enter OTP!");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const verifyRes = await fetch("http://localhost:3001/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        alert(verifyData.message || "Invalid OTP");
        return;
      }

      const signupRes = await fetch("http://localhost:3001/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const signupData = await signupRes.json();
      if (signupData.success) {
        alert("Signup successful!");
        setEmail("");
        setOtp("");
        setPassword("");
        setConfirmPassword("");
        setOtpSent(false);
        window.location.href="/login"
      } else {
        alert(signupData.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error during signup");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create an Account</h2>
        <p>Enter your details to get started with Handwriting Recognition.</p>

        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="otp-btn" onClick={sendOtp} disabled={sending}>
          {sending ? "Sending..." : "Send OTP"}
        </button>

        <label>Enter OTP</label>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => setOtp(e.target.value.replace(/\D/, ""))}
          className="otp-textbox"
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Choose a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="signup-btn" onClick={handleSignup}>
          Signup
        </button>

        <p className="login-text">
          Already a member? <span className="login-link">Login</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;