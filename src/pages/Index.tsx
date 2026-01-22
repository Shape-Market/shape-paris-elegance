import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import SavoirFaire from "@/components/SavoirFaire";
import Selection from "@/components/Selection";
import Expertise from "@/components/Expertise";
import Partners from "@/components/Partners";
import Sustainability from "@/components/Sustainability";
import Showroom from "@/components/Showroom";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ConsentBanner from "@/components/ConsentBanner";

const Index = () => {
  const [currentLang, setCurrentLang] = useState<'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar'>('fr');

  return (
    <div className="min-h-screen">
      <Navigation currentLang={currentLang} onLanguageChange={setCurrentLang} />
      <Hero currentLang={currentLang} />
      <Introduction currentLang={currentLang} />
      <SavoirFaire currentLang={currentLang} />
      <Selection currentLang={currentLang} />
      <Expertise currentLang={currentLang} />
      <Partners currentLang={currentLang} />
      <Sustainability currentLang={currentLang} />
      <Showroom currentLang={currentLang} />
      <Contact currentLang={currentLang} />
      <Footer currentLang={currentLang} />
      <ConsentBanner />
    </div>
  );
};

export default Index;
