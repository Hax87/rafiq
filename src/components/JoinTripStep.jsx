import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import axios from "axios";
import "./JoinTripStep.css";

const passengerIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png",// أيقونة للراكب
  iconSize: [35, 35],
  iconAnchor: [17, 35],// نقطة تثبيت الأيقونة
});

const driverIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",// أيقونة للسائق
  iconSize: [40, 40],
  iconAnchor: [20, 40],//
});

const calculateTime = (from, to) => {// حساب الوقت التقريبي بين نقطتين
  const R = 6371;// نصف قطر الأرض بالكيلومترات
  const dLat = ((to.lat - from.lat) * Math.PI) / 180;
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

const RoutePolyline = ({ from, to }) => {
  const [route, setRoute] = useState([]);

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await axios.get(
          `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`// جلب مسار الطريق بين النقطتين
        );
        const coordinates = response.data.routes[0].geometry.coordinates.map(// تحويل الإحداثيات إلى صيغة مناسبة
          ([lng, lat]) => ({ lat, lng })
        );
        setRoute(coordinates);
      } catch (error) {
        console.error("خطأ في جلب المسار:", error);
      }
    };
    if (from && to) fetchRoute();
  }, [from, to]);

  if (!route.length) return null;
  return <Polyline positions={route} color="green" />;
};

const JoinTripStep = ({ userData, onNext, onBack }) => {// مكون خطوة الانضمام للرحلة
  const [passengerPos, setPassengerPos] = useState(// الموقع الحالي للراكب
    userData.location || { lat: 24.7136, lng: 46.6753 }// الموقع الافتراضي
  );

  const [driver] = useState({// بيانات السائق الافتراضية
    name: "Ahmed",
    interests: ["سائق محترف", "سفر"],
    location: { lat: 24.715, lng: 46.677 },
  });

  useEffect(() => {// جلب الموقع الحالي إذا لم يكن موجودًا في userData
    if (!userData.location && navigator.geolocation) {// التحقق من دعم الجيولكاشن
      navigator.geolocation.getCurrentPosition(// جلب الموقع الحالي
        (pos) =>
          setPassengerPos({
            lat: pos.coords.latitude,// تعيين خط العرض
            lng: pos.coords.longitude,// تعيين خط الطول
          }),
        (err) => console.error(err)
      );
    }
  }, [userData.location]);

  if (!passengerPos)
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        تحميل الموقع...
      </div>
    );

  return (
    <div className="location-container">
      {/* زر الرجوع */}
      <button className="back-button" onClick={onBack}>
        &lt;
      </button>

      <MapContainer center={passengerPos} zoom={15} className="map-container"> //*/
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Marker position={passengerPos} icon={passengerIcon}>
          <Popup>موقعك الحالي</Popup>
        </Marker>

        <Marker position={driver.location} icon={driverIcon}>
          <Popup>
            <div>
              <strong>{driver.name}</strong>
              <br />
              اهتمامات: {driver.interests.join(", ")}
              <br />
              الوقت التقريبي: {calculateTime(passengerPos, driver.location)}{" "}
              دقيقة
            </div>
          </Popup>
        </Marker>

        <RoutePolyline from={passengerPos} to={driver.location} />
      </MapContainer>

      {/* زر المزيد من المعلومات */}
      <div className="bottom-button">
        <button className="create-trip-btn" onClick={() => onNext(10)}>
          مزيد من المعلومات عن رحلتك
        </button>
      </div>
    </div>
  );
};

export default JoinTripStep;
