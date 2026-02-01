const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const app = express();

// ---------------- Middleware ----------------
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ---------------- MySQL connection ----------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Khyber2702",
  database: "project"
});

db.connect(err => {
  if (err) console.error("❌ DB Connection Error:", err);
  else console.log("✅ Connected to MySQL Database");
});

// ---------------- Nodemailer setup ----------------
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "scriptsense.org@gmail.com",
    pass: "fjni lvlp ibap wtdb"
  }
});

// ---------------- Generate OTP ----------------
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ---------------- SEND OTP ----------------
app.post("/send-otp", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email required" });

  const otp = generateOTP();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

  db.query(
    "INSERT INTO otp_verification (email, otp, expires_at) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE otp=?, expires_at=?",
    [email, otp, expiresAt, otp, expiresAt],
    (err) => {
      if (err) return res.status(500).json({ success: false, message: "DB error", error: err });

      const mailOptions = {
        from: '"ScriptSense" <scriptsense.org@gmail.com>',
        to: email,
        subject: "OTP for Email Verification",
        html: `<div style="font-family:Arial, sans-serif; padding:10px;">
                <h2>Email Verification</h2>
                <p>Your One-Time Password (OTP) is:</p>
                <h1 style="color:#007bff;">${otp}</h1>
               </div>`
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) return res.status(500).json({ success: false, message: "Email not sent", error });
        return res.status(200).json({ success: true, message: "OTP sent successfully", info: info.response });
      });
    }
  );
});

// ---------------- VERIFY OTP ----------------
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ success: false, message: "Email and OTP required" });

  db.query(
    "SELECT * FROM otp_verification WHERE email=? AND otp=?",
    [email, otp],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: "DB error", error: err });
      if (result.length === 0) return res.status(400).json({ success: false, message: "Invalid OTP" });

      const otpData = result[0];
      if (new Date() > new Date(otpData.expires_at))
        return res.status(400).json({ success: false, message: "OTP expired" });

      return res.status(200).json({ success: true, message: "OTP verified successfully" });
    }
  );
});

// ---------------- SIGNUP ----------------
app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ success: false, message: "Email and password required" });

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", error: err });
    if (result.length > 0) return res.status(400).json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    db.query("INSERT INTO users (email, password) VALUES (?, ?)", [email, hashedPassword], (err2) => {
      if (err2) return res.status(500).json({ success: false, message: "DB error", error: err2 });
      return res.status(200).json({ success: true, message: "Signup successful" });
    });
  });
});

// ---------------- LOGIN ----------------
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.json({ success: false, message: "Email and password required" });

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.json({ success: false, message: "DB error", error: err });
    if (result.length === 0) return res.json({ success: false, message: "User not found" });

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success: false, message: "Incorrect password" });

    const userData = { id: user.id, email: user.email };
    return res.json({ success: true, user: userData });
  });
});

// ---------------- TrOCR IMAGE UPLOAD ----------------
const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) return cb(new Error("Only images allowed"));
    cb(null, true);
  }
});

app.post("/trocr", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "No image uploaded" });

  const filePath = path.resolve(req.file.path);

  exec(`python3 trocr_infer.py "${filePath}"`, (err, stdout, stderr) => {
    // Delete uploaded file after processing
    fs.unlink(filePath, unlinkErr => {
      if (unlinkErr) console.error("Failed to delete temp file:", unlinkErr);
    });

    if (err) {
      console.error("TrOCR Error:", err);
      console.error(stderr);
      return res.status(500).json({ success: false, message: "OCR processing failed" });
    }

    return res.json({ success: true, text: stdout.trim() });
  });
});

// ---------------- Start server ----------------
app.listen(3001, () => console.log("🚀 Server running at http://localhost:3001"));