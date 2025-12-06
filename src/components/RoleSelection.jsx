import React, { useState } from "react";
import "./RoleSelection.css";
import carImg from "../assets/car.png";
import travelImg from "../assets/سفر (1).png";
import maleImg from "../assets/Vector.png";
import femaleImg from "../assets/Vector2.png";

const RoleSelection = ({ onNext, onBack, userData = {} }) => {
  // نبدأ الحالة بالقيم الموجودة في userData أو القيم الافتراضية
  const [role, setRole] = useState(userData.role || "");
  const [gender, setGender] = useState(userData.gender || "");
  const [prefSilent, setPrefSilent] = useState(userData.prefSilent || false);
  const [prefWomenOnly, setPrefWomenOnly] = useState(userData.prefWomenOnly || false);
  const [numPeople, setNumPeople] = useState(userData.numPeople || 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role || !gender) {
      alert("الرجاء اختيار الدور والجنس");
      return;
    }
    // نرسل نسخة جديدة من userData مع التحديثات
    onNext && onNext({ ...userData, role, gender, prefSilent, prefWomenOnly, numPeople });
  };

  return (
    <div className="role-container">
      {/* زر الرجوع */}
      <button className="back-button" onClick={onBack}>&lt;</button>

      <h2>ايش دورك اليوم؟</h2>
      
      {/* خيارات الدور */}
      <div className="role-options">
        <div
          className={`role-card ${role === "car" ? "selected" : ""}`}
          onClick={() => setRole("car")}
        >
          <img src={carImg} alt="car" className="role-img" />
        </div>
        <div
          className={`role-card ${role === "travel" ? "selected" : ""}`}
          onClick={() => setRole("travel")}
        >
          <img src={travelImg} alt="travel" className="role-img" />
        </div>
      </div>

      <h3>هل انت؟</h3>

      {/* خيارات الجنس */}
      <div className="gender-options">
        <div
          className={`gender-card ${gender === "female" ? "selected" : ""}`}
          onClick={() => setGender("female")}
        >
          <img src={femaleImg} alt="female" className="gender-img" />
          أنثى
        </div>
        <div
          className={`gender-card ${gender === "male" ? "selected" : ""}`}
          onClick={() => setGender("male")}
        >
          <img src={maleImg} alt="male" className="gender-img" />
          ذكر
        </div>
      </div>

      {/* تفضيلات الرحلة */}
      <form onSubmit={handleSubmit} className="preferences-form">
        <label className="pref-row">
          <input
            type="checkbox"
            checked={prefSilent}
            onChange={() => setPrefSilent(!prefSilent)}
          />
          <span>هل تفضل رحلتك صامتة؟</span>
        </label>

        <label className="pref-row">
          <input
            type="checkbox"
            checked={prefWomenOnly}
            onChange={() => setPrefWomenOnly(!prefWomenOnly)}
          />
          <span>تفضل سائقة (للنساء فقط)؟</span>
        </label>

        <div className="num-people-wrapper">
          <label>كم الأشخاص اللي تفضل تركب معهم؟</label>
          <select value={numPeople} onChange={(e) => setNumPeople(Number(e.target.value))}>
            {[1, 2, 3, 4, 5].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="next-button">&#62;</button>
      </form>
    </div>
  );
};

export default RoleSelection;
