import React from "react";
import "./Welcome.css";
import logo from "../assets/logo.png";

const Welcome = ({ onNext }) => {
  return (
    <div className="welcome-container">
      <div className="logo-section">
        <img src={logo} alt="شعار التطبيق" className="logo" />
        <h1 className="title"></h1>
      </div>

      <button className="main-button" onClick={() => onNext(2)}>
        تسجيل برقم الجوال
      </button>

      <button className="secondary-button" onClick={() => alert("الدخول عن طريق نفاذ")}>
        الدخول عن طريق نفاذ
      </button>
    </div>
  );
};

export default Welcome;
