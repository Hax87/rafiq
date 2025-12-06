import React from "react";
import "./Destinations.css";

const Destinations = ({ userData = {}, onBack }) => {
  // الموقع الحالي من CreateTripStep أو JoinTripStep
  const currentLocation = userData.location || { lat: 0, lng: 0 };

  // الوجهة القادمة مأخوذة من الركاب القريبين أو أي بيانات مشتركة
  const nextDestination =
    userData.passengersList && userData.passengersList.length > 0//تحقق من وجود قائمة الركاب
      ? userData.passengersList[0].nextDestination//
      : "لم يتم تحديد الوجهة";

  // دالة العودة حسب الدور
  const handleBack = () => {// هنا يتم التعامل مع زر الإغلاق بناءً على الدور أو الدالة الممررة
    if (onBack) {
      onBack();
    } else {
      // إذا لم يتم تمرير onBack، نتحقق من الدور
      if (userData.role === "driver") window.alert("الرجوع إلى صفحة السائق");
      else window.alert("الرجوع إلى صفحة الراكب");
    }
  };

  return (
    <div className="dest-container">
      {/* زر الإغلاق × */}
      <button className="close-btn" onClick={handleBack}>
        ×
      </button>

      <h2 className="dest-title">تفاصيل رحلتك</h2>

      <div className="dest-box">
        {/* الموقع الحالي */}
        <div className="field">
          <label>📍 موقعي الحالي</label>
          <div className="value-box">
            {currentLocation.lat && currentLocation.lng
              ? `${currentLocation.lat.toFixed(5)}, ${currentLocation.lng.toFixed(5)}`
              : "لم يتم تحديد الموقع"}
          </div>
        </div>

        {/* الوجهة القادمة */}
        <div className="field">
          <label>🚏 وجهتك القادمة</label>
          <div className="value-box">{nextDestination}</div>
        </div>
      </div>
    </div>
  );
};

export default Destinations;
