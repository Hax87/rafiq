// LocationSelection.jsx
import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";// استيراد مكتبة Leaflet
import "./LocationSelection.css";// استيراد ملف CSS

delete L.Icon.Default.prototype._getIconUrl;// حذف طريقة الحصول على URL للأيقونة الافتراضية
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",// URL لأيقونة Retina
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",// URL لأيقونة عادية
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",// URL لظل الأيقونة
});

const DraggableMarker = ({ position, setPosition, setLocation }) => {//مكون العلامة القابلة للسحب
  useMapEvents({
    click: async (e) => {
      const latlng = e.latlng;
      setPosition(latlng);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`// جلب اسم المكان بناءً على الإحداثيات
        );
        const data = await res.json();
        setLocation(
          data.display_name || `${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`
        );
      } catch (err) {
        console.error(err);
        setLocation(`${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`);
      }
    },
  });

  return (
    <Marker
      position={position}
      draggable
      eventHandlers={{
        dragend: async (e) => {
          const latlng = e.target.getLatLng();
          setPosition(latlng);
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`
            );
            const data = await res.json();// جلب اسم المكان بناءً على الإحداثيات
            setLocation(
              data.display_name || `${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`
            );
          } catch (err) {
            console.error(err);
            setLocation(`${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`);
          }
        },
      }}
    />
  );
};

const LocationSelection = ({ onCreateTrip, onJoinTrip, onBack }) => {
  const [location, setLocation] = useState("");
  const [markerPosition, setMarkerPosition] = useState({ lat: 24.7136, lng: 46.6753 });
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setMarkerPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.warn("لم يتم تحديد الموقع:", err)
      );
    }
  }, []);

  const handleSearch = async (text) => {
    setLocation(text);
    if (!text) return setSuggestions([]);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${text}`
      );
      const data = await res.json();
      setSuggestions(data.slice(0, 5));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectSuggestion = (place) => {
    setMarkerPosition({ lat: parseFloat(place.lat), lng: parseFloat(place.lon) });
    setLocation(place.display_name);
    setSuggestions([]);
  };

  return (
    <div className="location-container">
      {/* خريطة */}
      <MapContainer
        center={markerPosition}
        zoom={12}
        style={{ width: "100%", height: "100vh" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <DraggableMarker
          position={markerPosition}
          setPosition={setMarkerPosition}
          setLocation={setLocation}
        />
      </MapContainer>

      {/* زر الرجوع */}
      <button className="back-button" onClick={onBack}>
        ‹
      </button>

      {/* البحث */}
      <div className="overlay-top">
        <input
          type="text"
          placeholder="حدد وجهتك التالية"
          value={location}
          onChange={(e) => handleSearch(e.target.value)}
          className="location-input"
        />
        {suggestions.length > 0 && (
          <ul className="suggestions-list">
            {suggestions.map((place, index) => (
              <li key={index} onClick={() => handleSelectSuggestion(place)}>
                {place.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* أزرار أسفل الصفحة */}
      <div className="location-buttons-bottom">
        <button className="create-trip-btn" onClick={() => onCreateTrip(markerPosition)}>
          إنشاء رحلة
        </button>
        <button className="join-trip-btn" onClick={() => onJoinTrip(markerPosition)}>
          الانضمام إلى رحلة
        </button>
      </div>
    </div>
  );
};

export default LocationSelection;
