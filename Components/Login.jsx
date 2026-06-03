import React, { useState } from "react";
import logo from "../src/assets/logo.png";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }
    // basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (onLogin) onLogin();
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="logo-wrapper">
          <img src={logo} alt="EduPath logo" className="logo-image" />
        </div>

        <h1 className="login-title">Welcome to EduPath AI</h1>
        <p className="login-sub">Your elite AI academic strategist</p>

        <div className="socials">
          <button className="social-btn">
            <span className="icon apple">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path fill="currentColor" d="M16.365 1.43c-.97.12-2.137.67-2.84 1.46-.61.7-1.14 1.83-.93 2.92 1.02.08 2.06-.58 2.72-1.32.6-.66 1.06-1.77 1.05-2.99zM12.3 4.9c-1.4 0-3.04.9-3.93 2.05-1.99 2.66-.52 6.6 1.43 8.77.97 1.04 2.08 2.21 3.5 2.17 1.39-.04 1.92-.9 3.6-.9 1.67 0 2.15.9 3.6.87 1.29-.03 2.1-1.06 2.98-2.1-2.07-1.23-2.75-3.7-4.17-5.62-1.1-1.52-2.42-2.86-4.0-2.84z"/>
              </svg>
            </span>
            <p className="text-white" >Continue with Apple</p>
          </button>

          <button className="social-btn">
            <span className="icon google">
              <svg viewBox="0 0 533.5 544.3" width="20" height="20" aria-hidden="true">
                <path fill="#4285F4" d="M533.5 278.4c0-17.4-1.6-34.1-4.6-50.4H272v95.3h146.9c-6.3 34-25 62.8-53.4 82.1v68.3h86.3c50.3-46.4 81.7-114.6 81.7-195.3z"/>
                <path fill="#34A853" d="M272 544.3c72.6 0 133.6-24 178.1-65.4l-86.3-68.3c-24 16.1-54.8 25.6-91.8 25.6-70.6 0-130.4-47.6-151.8-111.6H31.8v70.1C76 485.1 167.5 544.3 272 544.3z"/>
                <path fill="#FBBC05" d="M120.2 328.7c-10.6-31.6-10.6-65.7 0-97.3V161.3H31.8c-38.8 76.3-38.8 167.4 0 243.7l88.4-76.3z"/>
                <path fill="#EA4335" d="M272 109.7c39.5 0 75 13.6 102.9 40.2l77.1-77.1C405.6 24.8 346.6 0 272 0 167.5 0 76 59.2 31.8 161.3l88.4 70.1C141.6 157.3 201.4 109.7 272 109.7z"/>
              </svg>
            </span>
            <p className="text-white" >Continue with Google</p>
          </button>
        </div>

        <div className="or">OR USE EMAIL</div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <div className="label">Email Address</div>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="name@edu.com" />
          </label>

          <label className="field">
            <div className="label">Password</div>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="*******" />
          </label>

          {error && <div className="error">{error}</div>}

          <button className="primary" type="submit">Login to Dashboard</button>
        </form>

        <div className="signup">Don't have an account? <a> Create Account</a></div>

        <div className="login-footer">
          <div className="footer-item">🔒 SECURE DATA</div>
          <div className="footer-item">✨ AI POWERED</div>
          <div className="footer-item">🎓 ELITE MENTORS</div>
        </div>
      </div>
    </div>
  );
}
