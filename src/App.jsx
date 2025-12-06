import React, { useState, useEffect } from "react";
import Splash from "./components/Splash";
import Welcome from "./components/Welcome";
import PhoneNumber from "./components/PhoneNumber";
import RoleSelection from "./components/RoleSelection";
import InterestSelection from "./components/InterestSelection";
import Welcome2 from "./components/Welcome2";
import LocationSelection from "./components/LocationSelection";
import CreateTripStep from "./components/CreateTripStep";
import JoinTripStep from "./components/JoinTripStep";
import Destinations from "./components/Destinations";
import PassengerPage from "./components/PassengerPage"; // استيراد الصفحة الجديدة
import "./App.css";

function App() {
  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState({});

  // شاشة Splash لمدة ثانيتين
  useEffect(() => {
    const timer = setTimeout(() => setStep(1), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleNext = (nextStep, data = {}) => {
    setUserData((prev) => ({ ...prev, ...data }));
    setStep(nextStep);
  };

  const handleBack = () => {
    // زر الرجوع من LocationSelection يجب أن يرجع مباشرة لـ Welcome2 (step 5)
    if (step === 6) {
      setStep(5);
      return;
    }

    // الباقي حسب الترتيب
    switch (step) {
      case 1:
        setStep(0);
        break;
      case 2:
        setStep(1);
        break;
      case 3:
        setStep(2);
        break;
      case 4:
        setStep(3);
        break;
      case 5:
        setStep(4);
        break;
      case 7:
        setStep(6);
        break;
      case 8:
        setStep(7);
        break;
      case 9:
        setStep(6);
        break;
      case 10: // الرجوع من PassengerPage إلى JoinTripStep
        setStep(9);
        break;
      default:
        setStep((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="App">
      {step === 0 && <Splash />}
      {step === 1 && <Welcome onNext={() => handleNext(2)} />}
      {step === 2 && (
        <PhoneNumber onNext={(data) => handleNext(3, data)} onBack={handleBack} />
      )}
      {step === 3 && (
        <RoleSelection
          userData={userData}
          onNext={(data) => handleNext(4, data)}
          onBack={handleBack}
        />
      )}
      {step === 4 && (
        <InterestSelection
          userData={userData}
          onNext={(data) => handleNext(5, data)}
          onBack={handleBack}
        />
      )}
      {step === 5 && (
        <Welcome2
          userData={userData}
          onNext={() => handleNext(6)}
          onBack={handleBack}
        />
      )}
      {step === 6 && (
        <LocationSelection
          onCreateTrip={(pos) => handleNext(7, { location: pos, role: "driver" })}
          onJoinTrip={(pos) => handleNext(9, { location: pos, role: "passenger" })}
          onBack={handleBack}
        />
      )}
      {step === 7 && (
        <CreateTripStep
          userData={userData}
          onBack={handleBack} 
          onNextDestinations={(data) => handleNext(8, data)}
        />
      )}
      {step === 8 && (
        <Destinations userData={userData} onBack={handleBack} />
      )}
      {step === 9 && (
        <JoinTripStep
          userData={userData}
          onNext={() => handleNext(10)} // خطوة جديدة: PassengerPage
          onBack={handleBack}
        />
      )}
      {step === 10 && (
        <PassengerPage /> // عرض صفحة الراكب الجديدة
      )}
    </div>
  );
}

export default App;
