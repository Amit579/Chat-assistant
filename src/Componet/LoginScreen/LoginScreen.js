import React from "react";
import SocialLoginButton from "../SocialLoginButton/SocialLoginButton";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import "./LoginScreen.css";

export default function LoginScreen() {
  return (
    <div className="login-container">
      <h2>Welcome Back</h2>
      <input type="email" placeholder="Email" className="input" />
      <input type="password" placeholder="Password" className="input" />
      <button className="btn">Login</button>
      
      <p>Or login with</p>
      <div className="social-buttons">
        <SocialLoginButton icon={<FaGoogle />} label="Google" />
        <SocialLoginButton icon={<FaFacebook />} label="Facebook" />
      </div>
    </div>
  );
}
