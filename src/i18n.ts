import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "programs": "Programs",
        "bmi": "BMI Calculator",
        "blog": "Blog",
        "about": "About",
        "testimonials": "Testimonials",
        "booking": "Book Now",
        "contact": "Contact"
      },
      "hero": {
        "title": "Your Transformation Starts Here",
        "subtitle": "Personalized nutrition plans designed for your unique lifestyle and goals.",
        "cta": "Start Your Journey"
      },
      "bmi": {
        "title": "BMI Calculator",
        "weight": "Weight (kg)",
        "height": "Height (cm)",
        "calculate": "Calculate",
        "result": "Your BMI is: ",
        "category": "Category: "
      },
      "whatsapp": {
        "message": "Hello Youmna, I'm interested in a nutrition consultation!"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "home": "الرئيسية",
        "programs": "البراﻣﺞ",
        "bmi": "حاسبة الوزن",
        "blog": "المدونة",
        "about": "من نحن",
        "testimonials": "تجارب العملاء",
        "booking": "احجز الآن",
        "contact": "اتصل بنا"
      },
      "hero": {
        "title": "بداية التحول الحقيقي تبدأ من هنا",
        "subtitle": "خطط تغذية مخصصة مصممة خصيصاً لنمط حياتك وأهدافك الفريدة.",
        "cta": "ابدأ رحلتك الآن"
      },
      "bmi": {
        "title": "حاسبة كتلة الجسم",
        "weight": "الوزن (كجم)",
        "height": "الطول (سم)",
        "calculate": "احسب",
        "result": "مؤشر كتلة الجسم: ",
        "category": "التصنيف: "
      },
      "whatsapp": {
        "message": "مرحباً يمنى، أنا مهتم بالحصول على استشارة غذائية!"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
