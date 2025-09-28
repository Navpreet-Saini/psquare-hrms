// Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase"; // Your firebase.js setup
import '../styles/auth.css';
const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="logo-circle">
        <span className="logo-icon">✈️</span>
      </div>
      <h2>Create Your Account</h2>
      <div className="subtitle">Join us today and get started</div>
      <form onSubmit={handleSignup}>
        <label>Full Name</label>
        <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="John Doe" required />
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="john.doe@example.com" required />
        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Choose a strong password" required />
        <div className="input-hint">Password must be at least 8 characters long.</div>
        <label>Confirm Password</label>
        <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" required />
        {error && <div className="error">{error}</div>}
        <button type="submit" className="btn-primary">Sign Up</button>
      </form>
      <div className="auth-footer">Already have an account? <a href="/login">Log In</a></div>
    </div>
  );
};

export default Signup;
