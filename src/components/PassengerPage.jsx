import React from "react";
import "./PassengerPage.css";
import { FaMapMarkerAlt, FaUser, FaCar, FaUsers } from "react-icons/fa";

const rides = [
  {
    name: "محمد سعيد",
    location: "مدينة الملك عبدالله المالية",
    seats: "راكب",
    from: "حي الياسمين",
    to: "مدينة الملك عبدالله المالية",
    date: "الأربعاء",
    time: "4:00 PM",
  },
  {
    name: "فهد بن محمد",
    location: "مدينة الملك عبدالله المالية",
    seats: "راكبين",
    from: "الدرعية",
    to: "مدينة الملك عبدالله المالية",
    date: "الخميس",
    time: "6:20 PM",
  },
  {
    name: "سلمان عبدالله",
    location: "مدينة الملك عبدالله المالية",
    seats: "راكب",
    from: "حي النخيل",
    to: "مدينة الملك عبدالله المالية",
    date: "السبت",
    time: "1:30 PM",
  },
];

export default function PassengerPage() { /* */
  return (
    <div className="passenger-container">
      <div className="results-wrapper">
        {rides.map((ride, index) => (
          <div key={index} className="ride-card"> 
            <div className="ride-side"></div>

            <div className="ride-content">
              <div className="ride-top">
                <p className="ride-name">{ride.name}</p>
                <div className="ride-icon">
                  <FaUsers size={20} />
                </div>
              </div>

              <p className="ride-location">
                <FaMapMarkerAlt /> {ride.location}
              </p>

              <div className="ride-info">
                <div>
                  <strong>عدد الركاب:</strong> {ride.seats}
                </div>
                <div>
                  <strong>من:</strong> {ride.from}
                </div>
                <div>
                  <strong>إلى:</strong> {ride.to}
                </div>
                <div>
                  <strong>اليوم:</strong> {ride.date}
                </div>
                <div>
                  <strong>الوقت:</strong> {ride.time}
                </div>
              </div>

              <p className="ride-note">
                * الأسعار تختلف على حسب المسافة وعدد الركاب ووجهة السائق.
              </p>
               <p className="ride-note">
                * 
               لديكم اهتمامات مشتركة في الثقافة، أقترح لكم الحديث حول موضوع المدن الذكية وارتباطها
بتحسين جودة الحياة.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
