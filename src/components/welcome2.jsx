import React from "react";
import logo from "../assets/logo.png"; // تأكدي من المسار الصحيح
import "./Welcome2.css";

const Welcome2 = ({ onNext, onBack }) => {
  return (
    <div className="welcome2-container">
      {/* زر الرجوع */}
      <button className="back-button" onClick={onBack}>&lt;</button> 

      {/* الشعار */}
      <img src={logo} alt="شعار رفيق" className="welcome2-logo" />

      {/* النص */}
      <h2 className="welcome2-text">يلا بدينا؟</h2>

      {/* زر التأكيد */}
      <button className="welcome2-btn" onClick={onNext}>أكيد</button>
    </div>
  );
};

export default Welcome2;
