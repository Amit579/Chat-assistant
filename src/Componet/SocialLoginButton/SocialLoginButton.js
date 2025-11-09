import React from "react";
import "./SocialLoginButton.css";

export default function SocialLoginButton({ icon, label }) {
  return (
    <button className="social-btn">
      {icon} <span>{label}</span>
    </button>
  );
}
