import { useEffect } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import languages from "@/lib/languages.json";
import { detectLanguage, htmlLang, isLanguage, STORAGE_KEY, type Language } from "@/lib/i18n";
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

export type { Language } from "@/lib/i18n";

const Index = () => {
  const { lang } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Unknown language in the URL (e.g. old /it or /ar links): send to the detected language.
  if (!isLanguage(lang)) {
    return <Navigate to={`/${detectLanguage()}/${location.hash}`} replace />;
  }
  const currentLang: Language = lang;

  const handleLanguageChange = (newLang: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {
      /* storage unavailable */
    }
    navigate(`/${newLang}/${window.location.hash}`);
  };

  return <LanguagePage currentLang={currentLang} onLanguageChange={handleLanguageChange} />;
};

const LanguagePage = ({
  currentLang,
  onLanguageChange,
}: {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}) => {
  useEffect(() => {
    document.documentElement.lang = htmlLang(currentLang);
    document.title = languages[currentLang].title;
  }, [currentLang]);

  return (
    <div className="min-h-screen">
      <Navigation currentLang={currentLang} onLanguageChange={onLanguageChange} />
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
      <ConsentBanner currentLang={currentLang} />
    </div>
  );
};

export default Index;
