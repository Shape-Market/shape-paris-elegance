import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import SavoirFaire from "@/components/SavoirFaire";
import Selection from "@/components/Selection";
import Expertise from "@/components/Expertise";
import Partners from "@/components/Partners";
import Portfolio from "@/components/Portfolio";
import Sustainability from "@/components/Sustainability";
import Showroom from "@/components/Showroom";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ConsentBanner from "@/components/ConsentBanner";

export type Language = 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';

const supportedLangs: Language[] = ['fr', 'en', 'es', 'it', 'pt', 'zh', 'ar'];
const STORAGE_KEY = 'shapemarket-language';

const Index = () => {
  const [currentLang, setCurrentLang] = useState<Language>('fr');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang') as Language;
    const storedLang = localStorage.getItem(STORAGE_KEY) as Language | null;
    const initialLang = supportedLangs.includes(urlLang) ? urlLang : supportedLangs.includes(storedLang) ? storedLang : 'fr';
    setCurrentLang(initialLang);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const params = new URLSearchParams(window.location.search);
    params.set('lang', lang);
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  }, [currentLang]);

  const isRTL = currentLang === 'ar';

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navigation currentLang={currentLang} onLanguageChange={handleLanguageChange} />
      <Hero currentLang={currentLang} />
      <Introduction currentLang={currentLang} />
      <SavoirFaire currentLang={currentLang} />
      <Selection currentLang={currentLang} />
      <Expertise currentLang={currentLang} />
      <Partners currentLang={currentLang} />
      <Portfolio currentLang={currentLang} />
      <Sustainability currentLang={currentLang} />
      <Showroom currentLang={currentLang} />
      <Contact currentLang={currentLang} />
      <Footer currentLang={currentLang} />
      <ConsentBanner />
    </div>
  );
};

export default Index;
