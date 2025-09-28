
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import '../styles/auth.css';
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, email, password);
    navigate("/"); 
  } catch (err) {
    setError("Invalid credentials.");
  }
};

  return (
    <div className="auth-container">
      <div className="logo-circle">
        <span className="logo-icon">✈️</span>
      </div>
      <h2>Log In to Journey Booking Platform</h2>
      <div className="subtitle">Welcome back! Please enter your credentials to continue.</div>
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required />
        {error && <div className="error">{error}</div>}
        <button type="submit" className="btn-primary">Log In</button>
      </form>
      <div className="auth-footer">
        Don't have an account? <a href="/signup">Sign Up</a>
      </div>
    </div>
  );
};

export default Login;
