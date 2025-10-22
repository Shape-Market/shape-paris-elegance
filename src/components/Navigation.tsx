import { useState } from "react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/shape-market-favicon.png";
interface NavigationProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh';
  onLanguageChange: (lang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh') => void;
}
const Navigation = ({
  currentLang,
  onLanguageChange
}: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSelectionOpen, setIsSelectionOpen] = useState(false);

  const translations = {
    fr: {
      about: "À Propos",
      approach: "Approche",
      selection: "Sélection",
      outerwear: "Outerwear",
      knitwear: "Knitwear",
      techwear: "Techwear",
      expertise: "Expertise",
      studio: "Studio",
      contact: "Contact"
    },
    en: {
      about: "About",
      approach: "Approach",
      selection: "Selection",
      outerwear: "Outerwear",
      knitwear: "Knitwear",
      techwear: "Techwear",
      expertise: "Expertise",
      studio: "Studio",
      contact: "Contact"
    },
    es: {
      about: "Acerca de",
      approach: "Enfoque",
      selection: "Selección",
      outerwear: "Outerwear",
      knitwear: "Knitwear",
      techwear: "Techwear",
      expertise: "Experiencia",
      studio: "Estudio",
      contact: "Contacto"
    },
    it: {
      about: "Chi Siamo",
      approach: "Approccio",
      selection: "Selezione",
      outerwear: "Outerwear",
      knitwear: "Knitwear",
      techwear: "Techwear",
      expertise: "Competenza",
      studio: "Studio",
      contact: "Contatto"
    },
    pt: {
      about: "Sobre",
      approach: "Abordagem",
      selection: "Seleção",
      outerwear: "Outerwear",
      knitwear: "Knitwear",
      techwear: "Techwear",
      expertise: "Experiência",
      studio: "Estúdio",
      contact: "Contato"
    },
    zh: {
      about: "关于",
      approach: "方法",
      selection: "精选",
      outerwear: "外套系列",
      knitwear: "针织系列",
      techwear: "科技服装",
      expertise: "专业能力",
      studio: "工作室",
      contact: "联系我们"
    }
  };
  const t = translations[currentLang];
  
  const navItems = [
    { label: t.about, href: "#introduction" },
    { label: t.approach, href: "#savoir-faire" },
    { label: t.expertise, href: "#expertise" },
    { label: t.studio, href: "#showroom" },
    { label: t.contact, href: "#contact" }
  ];

  const selectionSubItems = [
    { label: t.outerwear, href: "#selection" },
    { label: t.knitwear, href: "#selection" },
    { label: t.techwear, href: "#selection" }
  ];
  const languages = [{
    code: 'fr' as const,
    label: 'FR'
  }, {
    code: 'en' as const,
    label: 'EN'
  }, {
    code: 'es' as const,
    label: 'ES'
  }, {
    code: 'it' as const,
    label: 'IT'
  }, {
    code: 'pt' as const,
    label: 'PT'
  }, {
    code: 'zh' as const,
    label: '中文'
  }];
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
            <img src={logo} alt="Shape Market" className="h-5 sm:h-6 md:h-8 w-auto" />
            <span className="font-serif tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs sm:text-sm md:text-lg font-normal whitespace-nowrap">
              SHAPE MARKET
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.slice(0, 2).map(item => (
              <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
                {item.label}
              </a>
            ))}
            
            {/* Selection Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsSelectionOpen(!isSelectionOpen)}
                onMouseEnter={() => setIsSelectionOpen(true)}
                onMouseLeave={() => setIsSelectionOpen(false)}
                className="flex items-center gap-1 text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors"
              >
                {t.selection}
                <ChevronDown className="w-3 h-3" />
              </button>
              
              {isSelectionOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-background border border-border shadow-lg min-w-[160px]"
                  onMouseEnter={() => setIsSelectionOpen(true)}
                  onMouseLeave={() => setIsSelectionOpen(false)}
                >
                  {selectionSubItems.map(subItem => (
                    <a
                      key={subItem.label}
                      href={subItem.href}
                      className="block px-6 py-3 text-sm font-body font-light tracking-wide hover:bg-secondary transition-colors"
                      onClick={() => setIsSelectionOpen(false)}
                    >
                      {subItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {navItems.slice(2).map(item => (
              <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
                {item.label}
              </a>
            ))}
            
            {/* Language Selector */}
            <div className="relative">
              <button onClick={() => setIsLangOpen(!isLangOpen)} className="flex items-center gap-2 text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
                <Globe className="w-4 h-4" />
                {currentLang.toUpperCase()}
              </button>
              
              {isLangOpen && <div className="absolute top-full right-0 mt-2 bg-background border border-border shadow-lg">
                  {languages.map(lang => <button key={lang.code} onClick={() => {
                onLanguageChange(lang.code);
                setIsLangOpen(false);
              }} className={`block w-full px-6 py-3 text-left text-sm hover:bg-secondary transition-colors ${currentLang === lang.code ? 'bg-secondary' : ''}`}>
                      {lang.label}
                    </button>)}
                </div>}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <div className="lg:hidden border-t border-border py-6">
            <div className="flex flex-col gap-6">
              {navItems.slice(0, 2).map(item => (
                <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              
              {/* Mobile Selection with Submenu */}
              <div className="flex flex-col gap-2">
                <span className="text-sm font-body font-light tracking-wide">{t.selection}</span>
                <div className="flex flex-col gap-3 pl-4">
                  {selectionSubItems.map(subItem => (
                    <a
                      key={subItem.label}
                      href={subItem.href}
                      className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {subItem.label}
                    </a>
                  ))}
                </div>
              </div>

              {navItems.slice(2).map(item => (
                <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              
              <div className="flex gap-4 pt-4 border-t border-border">
                {languages.map(lang => <button key={lang.code} onClick={() => {
              onLanguageChange(lang.code);
              setIsMenuOpen(false);
            }} className={`text-sm font-body tracking-wide ${currentLang === lang.code ? 'font-bold' : 'font-light'}`}>
                    {lang.label}
                  </button>)}
              </div>
            </div>
          </div>}
      </div>
    </nav>;
};
export default Navigation;