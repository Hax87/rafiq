import React, { useState } from "react";
import "./PhoneNumber.css";

const countries = [
  { name: "Saudi Arabia", code: "+966" },
  { name: "United States", code: "+1" },
  { name: "UAE", code: "+971" },
  { name: "Kuwait", code: "+965" },
  { name: "Bahrain", code: "+973" },
  { name: "Oman", code: "+968" },
  { name: "Qatar", code: "+974" },
  

];

const PhoneNumber = ({ onNext, onBack }) => {
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(countries[0].code);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.match(/^\d{6,15}$/)) {
      alert("الرجاء إدخال رقم صحيح");
      return;
    }
    onNext({ phone: `${country}${phone}` });
  };

  return (
    <div className="phone-container">
      <button className="back-button" onClick={onBack}>&lt;</button>
      <h2>التسجيل برقم الجوال</h2>
      <form className="phone-form" onSubmit={handleSubmit}>
        <div className="phone-row">
          <select
            className="country-select"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
          <input
            type="text"
            className="phone-input"
            placeholder="ادخل رقم جوالك"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/, ""))}
          />
        </div>
        <button type="submit" className="next-button">&gt;</button>
      </form>
    </div>
  );
};

export default PhoneNumber;
