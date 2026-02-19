import { getSettings } from "./storage";

type LangKey = 'en' | 'es' | 'hi';

const translations = {
  en: {
    'nav.dashboard': 'Dashboard',
    'nav.discovery': 'Discovery',
    'nav.studio': 'Studio',
    'nav.pipeline': 'Pipeline',
    'nav.preview': 'Preview',
    'nav.settings': 'Settings',
    'dash.title': 'Dashboard Overview',
    'dash.neural_active': 'Neural Engine Active',
    'dash.views': 'Real-time Views',
    'dash.subs': 'Subscribers',
    'dash.ctr': 'Avg. CTR',
    'dash.neural_status': 'Neural Engine Status',
    'dash.processing': 'Processing',
    'dash.pivot': 'Neural Pivot Suggestion',
    'dash.pivot_btn': 'Pivot Now',
    'settings.title': 'Settings & Privacy',
    'settings.api_key': 'Gemini API Key',
    'settings.api_desc': 'Your key is stored locally on your device.',
    'settings.lang': 'Language',
    'settings.danger': 'Danger Zone',
    'settings.clear_data': 'Clear All Data & Logout'
  },
  es: {
    'nav.dashboard': 'Panel',
    'nav.discovery': 'Descubrimiento',
    'nav.studio': 'Estudio',
    'nav.pipeline': 'Flujo',
    'nav.preview': 'Vista Previa',
    'nav.settings': 'Ajustes',
    'dash.title': 'Resumen del Panel',
    'dash.neural_active': 'Motor Neuronal Activo',
    'dash.views': 'Vistas en Tiempo Real',
    'dash.subs': 'Suscriptores',
    'dash.ctr': 'CTR Promedio',
    'dash.neural_status': 'Estado del Motor',
    'dash.processing': 'Procesando',
    'dash.pivot': 'Sugerencia Neuronal',
    'dash.pivot_btn': 'Pivotar Ahora',
    'settings.title': 'Ajustes y Privacidad',
    'settings.api_key': 'Clave API Gemini',
    'settings.api_desc': 'Tu clave se almacena localmente en tu dispositivo.',
    'settings.lang': 'Idioma',
    'settings.danger': 'Zona de Peligro',
    'settings.clear_data': 'Borrar Datos y Salir'
  },
  hi: {
    'nav.dashboard': 'डैशबोर्ड',
    'nav.discovery': 'खोज',
    'nav.studio': 'स्टूडियो',
    'nav.pipeline': 'पाइपलाइन',
    'nav.preview': 'पूर्वावलोकन',
    'nav.settings': 'सेटिंग्स',
    'dash.title': 'डैशबोर्ड अवलोकन',
    'dash.neural_active': 'न्यूरल इंजन सक्रिय',
    'dash.views': 'रीयल-टाइम व्यूज',
    'dash.subs': 'सब्सक्राइबर्स',
    'dash.ctr': 'औसत CTR',
    'dash.neural_status': 'न्यूरल इंजन स्थिति',
    'dash.processing': 'प्रोसेसिंग',
    'dash.pivot': 'न्यूरल सुझाव',
    'dash.pivot_btn': 'अभी बदलें',
    'settings.title': 'सेटिंग्स और गोपनीयता',
    'settings.api_key': 'जेमिनी API कुंजी',
    'settings.api_desc': 'आपकी कुंजी आपके डिवाइस पर स्थानीय रूप से संग्रहीत है।',
    'settings.lang': 'भाषा',
    'settings.danger': 'खतरा क्षेत्र',
    'settings.clear_data': 'सभी डेटा मिटाएं'
  }
};

export const t = (key: string): string => {
  const lang = getSettings().language as LangKey;
  const lexicon = translations[lang] || translations['en'];
  // @ts-ignore - Simple implementation for demo
  return lexicon[key] || key;
};

// Helper to get current language label
export const getCurrentLangLabel = () => {
  const lang = getSettings().language;
  if (lang === 'es') return 'Español';
  if (lang === 'hi') return 'हिन्दी';
  return 'English';
};