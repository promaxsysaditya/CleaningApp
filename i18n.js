import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// 1. The Dictionaries
const resources = {
  en: {
    translation: {
      "worker_registration": "Worker Registration",
      "full_name": "Full Name",
      "phone": "Phone Number",
      "address": "Residential Address",
      "aadhar": "Aadhar Number (12 Digits)",
      "area": "Area / Village",
      "upload_id": "Upload Govt ID Photo",
      "submit": "Submit Registration",
      "switch_lang": "हिंदी में बदलें"
    }
  },
  hi: {
    translation: {
      "worker_registration": "कार्यकर्ता पंजीकरण",
      "full_name": "पूरा नाम",
      "phone": "फ़ोन नंबर",
      "address": "आवासीय पता",
      "aadhar": "आधार नंबर (12 अंक)",
      "area": "क्षेत्र / गांव",
      "upload_id": "सरकारी आईडी फोटो अपलोड करें",
      "submit": "पंजीकरण जमा करें",
      "switch_lang": "मराठीत बदला"
    }
  },
  mr: {
    translation: {
      "worker_registration": "कामगार नोंदणी",
      "full_name": "पूर्ण नाव",
      "phone": "फोन नंबर",
      "address": "रहिवासी पत्ता",
      "aadhar": "आधार क्रमांक (१२ अंक)",
      "area": "भाग / गाव",
      "upload_id": "सरकारी ओळखपत्र अपलोड करा",
      "submit": "नोंदणी सबमिट करा",
      "switch_lang": "Switch to English"
    }
  }
};

// 2. Initialization
i18n
  .use(initReactI18next)
  .init({
    resources,
    // Automatically use the phone's native language, otherwise default to English
    lng: Localization.locale ? Localization.locale.split('-')[0] : 'en', 
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
