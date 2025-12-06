import React, { useState } from "react";
import "./InterestSelection.css";

const interestsList = [//هنا القائمه اللي فيها الاهتمامت
  "رياضة","علوم","فنون","هندسة","برمجة","تقنية",
  "ثقافة","سياسة","قراءة","تاريخ","جغرافيا","ذكاء اصطناعي",
  "رسم","موضة","ميك اب"
];

const InterestSelection = ({ onNext, onBack, userData = {} }) => {//اهلا بك في مكون اختيار الاهتمامات
  // نبدأ الحالة بالاهتمامات الموجودة في userData أو فارغة
  const [selected, setSelected] = useState(userData.interests || []);

  const toggleInterest = (interest) => {//تبديل اختيار الاهتمام
    if (selected.includes(interest)) {// إذا كان الاهتمام موجودًا، نحذفه
      setSelected(selected.filter(i => i !== interest));// حذف الاهتمام من القائمة
    } else {
      setSelected([...selected, interest]);//إضافة الاهتمام إلى القائمة
    }
  };

  const handleNext = () => {
    if (selected.length === 0) {
      alert("الرجاء اختيار اهتمام واحد على الأقل");//تنبيه إذا لم يتم اختيار أي اهتمام
      return;
    }
    // نرسل نسخة جديدة من userData مع الاهتمامات المحدثة
    onNext && onNext({ ...userData, interests: selected });
  };

  return (
    <div className="container">
      {/* زر الرجوع */}
      <button className="back-button" onClick={onBack}>&lt;</button>

      <h2 className="title">إيش هي اهتماماتك؟</h2>

      {/* شبكة الاهتمامات */}
      <div className="grid">
        {interestsList.map((interest) => (
          <button
            key={interest}
            type="button"
            className={`interest-btn ${selected.includes(interest) ? "selected" : ""}`}
            onClick={() => toggleInterest(interest)}
          >
            {interest}
          </button>
        ))}
      </div>

      {/* زر التالي */}
      <button className="next-btn" onClick={handleNext}>&gt;</button>
    </div>
  );
};

export default InterestSelection;
