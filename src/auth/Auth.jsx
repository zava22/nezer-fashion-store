import React, { useState } from "react";
import { loginUser, registerUser } from "../api";
import "./Auth.css";

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      const res = await loginUser({ email, password });
      if (res.success) {
        // Save auth token & user info to localStorage
        localStorage.setItem("nezer_token", res.token);
        localStorage.setItem("nezer_user", JSON.stringify(res.user));
        alert(`Welcome back, ${res.user.name}!`);
        if (onLoginSuccess) onLoginSuccess(res.user);
      } else {
        alert(res.message || "Login failed");
      }
    } else {
      if (!name) return alert("Please enter your name");
      const res = await registerUser({ name, email, password });
      if (res.success) {
        // Save auth token & user info to localStorage
        localStorage.setItem("nezer_token", res.token);
        localStorage.setItem("nezer_user", JSON.stringify(res.user));
        alert("Account created successfully!");
        if (onLoginSuccess) onLoginSuccess(res.user);
      } else {
        alert(res.message || "Registration failed");
      }
    }
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">{isLogin ? "🔑 Login" : "📝 Register"}</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="auth-btn">
          {isLogin ? "Sign In" : "Create Account"}
        </button>
      </form>
      <div className="auth-switch">
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Register" : "Login"}
        </span>
      </div>
    </div>
  );
}