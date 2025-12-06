import React, { useEffect } from "react";
import "./Splash.css";
import logo from "../assets/logo.png"; // ضع شعارك في assets

const Splash = ({ onNext }) => {
  useEffect(() => {
    const timer = setTimeout(() => onNext(1), 2000); // بعد ثانيتين الانتقال
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="splash-container">
      <img src={logo} alt="Logo" className="splash-logo" />
    </div>
  );
};

export default Splash;
