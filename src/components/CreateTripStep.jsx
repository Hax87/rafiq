import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";// استيراد أنماط Leaflet
import L from "leaflet";// استيراد مكتبة Leaflet
import axios from "axios";// استيراد مكتبة axios
import "./CreateTripStep.css"; // استيراد ملف CSS

// إعداد أيقونات Leaflet
delete L.Icon.Default.prototype._getIconUrl;// حذف طريقة الحصول على URL للأيقونة الافتراضية
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",// URL لأيقونة Retina
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",// URL لأيقونة عادية
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",// URL لظل الأيقونة
});

// مكون العلامة القابلة للسحب
const DraggableMarker = ({ position, setPosition }) => {//هنا يتم تعريف المكون الذي يمثل علامة يمكن سحبها على الخريطة
  useMapEvents({
    click: (e) => setPosition(e.latlng),// تحديث الموقع عند النقر على الخريطة
  });

  return (
    <Marker
      position={position}// تعيين موقع العلامة
      draggable
      eventHandlers={{ dragend: (e) => setPosition(e.target.getLatLng()) }}// تحديث الموقع من السحب
    />
  );
};

// حساب الوقت التقريبي بين نقطتين
const calculateTime = (from, to) => {// هنا يتم تعريف دالة لحساب الوقت التقريبي بين نقطتين جغرافيتين
  const R = 6371;
  const dLat = ((to.lat - from.lat) * Math.PI) / 180;//كود جاهز اخذته
  const dLng = ((to.lng - from.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((from.lat * Math.PI) / 180) *
      Math.cos((to.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  const speed = 40;
  return Math.round((distance / speed) * 60);
};

// مكون لجلب مسار الطريق بين نقطتين
const RoutePolyline = ({ from, to }) => {// هنا يتم تعريف مكون لعرض مسار الطريق بين نقطتين على الخريطة
  const [route, setRoute] = useState([]);

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await axios.get(
          `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`
        );
        const coordinates = response.data.routes[0].geometry.coordinates.map(([lng, lat]) => ({ lat, lng }));
        setRoute(coordinates);
      } catch (error) {
        console.error("خطأ في جلب مسار الطريق:", error);// تسجيل الخطأ في حالة الفشل
      }
    };
    fetchRoute();
  }, [from, to]);

  if (!route.length) return null;
  return <Polyline positions={route} color="green" />;
};

const CreateTripStep = ({ userData, onBack, onNextDestinations }) => {// هنا يتم تعريف المكون الرئيسي لإنشاء رحلة
  const [markerPosition, setMarkerPosition] = useState(userData.location || { lat: 24.7136, lng: 46.6753 });
  const [passengers, setPassengers] = useState(1);// عدد الركاب الافتراضي
  const [showPassengerSelector, setShowPassengerSelector] = useState(false);
  const [displayPassengers, setDisplayPassengers] = useState([]);

  const nearbyPassengers = [//هنا الركاب القريبين الافتراضيين واهتماماتهم ومواقعهم
    { name: "Ali", interests: ["رياضة"], location: { lat: 24.7145, lng: 46.676 } },
    { name: "Sara", interests: ["تكنولوجيا"], location: { lat: 24.7125, lng: 46.674 } },
    { name: "Khalid", interests: ["سفر", "مطاعم"], location: { lat: 24.7152, lng: 46.6772 } },
  ];

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setMarkerPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.error(err)
      );
    }
  }, []);

  const incrementPassengers = () => {
    const newCount = Math.min(passengers + 1, nearbyPassengers.length);
    setPassengers(newCount);
    setDisplayPassengers(nearbyPassengers.slice(0, newCount));
  };

  const decrementPassengers = () => {
    const newCount = Math.max(passengers - 1, 1);
    setPassengers(newCount);
    setDisplayPassengers(nearbyPassengers.slice(0, newCount));
  };

  return (
    <div className="location-container">
      <MapContainer center={markerPosition} zoom={15} style={{ width: "100%", height: "100vh" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <DraggableMarker position={markerPosition} setPosition={setMarkerPosition} />

        {displayPassengers.map((passenger, idx) => (
          <React.Fragment key={idx}>
            <Marker position={passenger.location}>
              <Popup>
                <div>
                  <strong>{passenger.name}</strong>
                  <br />
                  اهتمامات: {passenger.interests.join(", ")}
                  <br />
                  الوقت التقريبي: {calculateTime(markerPosition, passenger.location)} دقيقة
                </div>
              </Popup>
            </Marker>
            <RoutePolyline from={markerPosition} to={passenger.location} />
          </React.Fragment>
        ))}
      </MapContainer>

      {/* أزرار أعلى الخريطة */}
      <button className="nav-button left" onClick={onBack}>‹</button>
      <button className="nav-button right" onClick={() => onNextDestinations && onNextDestinations()}>›</button>

      {/* أزرار التحكم أسفل الخريطة */}
      <div className="location-buttons-bottom">
        <button className="create-trip-btn" onClick={() => setShowPassengerSelector(prev => !prev)}>
          عدد الركاب: {passengers}
        </button>
        <button className="create-trip-btn">الوقت</button>
        <button className="create-trip-btn">أشخاص قريبين</button>
      </div>

      {/*  اختيار الركاب */}
      {showPassengerSelector && (//عرض محدد عدد الركاب
        <div className="passenger-selector">
          <button onClick={decrementPassengers} style={{ fontSize: "20px", padding: "5px 10px" }}>-</button>
          <span style={{ fontSize: "18px", minWidth: "30px", textAlign: "center" }}>{passengers}</span>
          <button onClick={incrementPassengers} style={{ fontSize: "20px", padding: "5px 10px" }}>+</button>
          <button onClick={() => setShowPassengerSelector(false)} style={{ marginLeft: "15px", padding: "5px 10px" }}>تم</button>
        </div>
      )}
    </div>
  );
};

export default CreateTripStep;
