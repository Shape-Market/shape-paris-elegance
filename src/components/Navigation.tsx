import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/shape_market_logo.jpg";

interface NavigationProps {
  currentLang: 'fr' | 'en' | 'es';
  onLanguageChange: (lang: 'fr' | 'en' | 'es') => void;
}

const Navigation = ({ currentLang, onLanguageChange }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const translations = {
    fr: {
      home: "Accueil",
      savoirFaire: "Savoir-Faire",
      selection: "Sélection",
      expertise: "Expertise",
      showroom: "Showroom",
      contact: "Contact"
    },
    en: {
      home: "Home",
      savoirFaire: "Savoir-Faire",
      selection: "Selection",
      expertise: "Expertise",
      showroom: "Showroom",
      contact: "Contact"
    },
    es: {
      home: "Inicio",
      savoirFaire: "Saber Hacer",
      selection: "Selección",
      expertise: "Experiencia",
      showroom: "Showroom",
      contact: "Contacto"
    }
  };

  const t = translations[currentLang];

  const navItems = [
    { label: t.home, href: "#home" },
    { label: t.savoirFaire, href: "#savoir-faire" },
    { label: t.selection, href: "#selection" },
    { label: t.expertise, href: "#expertise" },
    { label: t.showroom, href: "#showroom" },
    { label: t.contact, href: "#contact" },
  ];

  const languages = [
    { code: 'fr' as const, label: 'FR' },
    { code: 'en' as const, label: 'EN' },
    { code: 'es' as const, label: 'ES' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-4">
            <img 
              src={logo} 
              alt="Shape Market" 
              className="h-12 w-auto"
            />
            <span className="font-serif text-xl font-light tracking-[0.2em] uppercase">
              SHAPE MARKET
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors"
              >
                <Globe className="w-4 h-4" />
                {currentLang.toUpperCase()}
              </button>
              
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 bg-background border border-border shadow-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`block w-full px-6 py-3 text-left text-sm hover:bg-secondary transition-colors ${
                        currentLang === lang.code ? 'bg-secondary' : ''
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border py-6">
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              <div className="flex gap-4 pt-4 border-t border-border">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      onLanguageChange(lang.code);
                      setIsMenuOpen(false);
                    }}
                    className={`text-sm font-body tracking-wide ${
                      currentLang === lang.code ? 'font-bold' : 'font-light'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
