import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-update.svg";
import logoText from "@/assets/shape-market-text.svg";
interface NavigationProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
  onLanguageChange: (lang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar') => void;
}
const Navigation = ({
  currentLang,
  onLanguageChange
}: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const translations = {
    fr: {
      about: "À Propos",
      approach: "Approche",
      selection: "Sélection",
      outerwear: "Outerwear",
      knitwear: "Knitwear",
      techwear: "Techwear",
      expertise: "Expertise",
      partners: "Nos Partenaires",
      portfolio: "Réalisations",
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
      partners: "Our Partners",
      portfolio: "Projects",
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
      partners: "Nuestros Socios",
      portfolio: "Proyectos",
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
      partners: "I Nostri Partner",
      portfolio: "Progetti",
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
      partners: "Nossos Parceiros",
      portfolio: "Projetos",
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
      partners: "我们的合作伙伴",
      portfolio: "项目案例",
      studio: "工作室",
      contact: "联系我们"
    },
    ar: {
      about: "من نحن",
      approach: "نهجنا",
      selection: "تشكيلتنا",
      outerwear: "الملابس الخارجية",
      knitwear: "التريكو",
      techwear: "الملابس التقنية",
      expertise: "خبرتنا",
      partners: "شركاؤنا",
      portfolio: "المشاريع",
      studio: "الاستوديو",
      contact: "اتصل بنا"
    }
  };
  const t = translations[currentLang];
  const navItems = [{
    label: t.about,
    href: "#introduction"
  }, {
    label: t.approach,
    href: "#savoir-faire"
  }, {
    label: t.expertise,
    href: "#expertise"
  }, {
    label: t.partners,
    href: "#partners"
  }, {
    label: t.portfolio,
    href: "#portfolio"
  }, {
    label: currentLang === 'fr' ? 'Durabilité' : currentLang === 'en' ? 'Sustainability' : currentLang === 'es' ? 'Sostenibilidad' : currentLang === 'it' ? 'Sostenibilità' : currentLang === 'pt' ? 'Sustentabilidade' : currentLang === 'ar' ? 'الاستدامة' : '可持续性',
    href: "#sustainability"
  }, {
    label: t.studio,
    href: "#showroom"
  }, {
    label: t.contact,
    href: "#contact"
  }];
  const selectionSubItems = [{
    label: t.outerwear,
    href: "#selection"
  }, {
    label: t.knitwear,
    href: "#selection"
  }, {
    label: t.techwear,
    href: "#selection"
  }];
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
  }, {
    code: 'ar' as const,
    label: 'عربي'
  }];
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
            <img src={logo} alt="Shape Market logo - luxury fashion design studio Paris" className="h-14 sm:h-[4.5rem] md:h-20 w-auto" />
            
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.slice(0, 2).map(item => <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
                {item.label}
              </a>)}
            
            {/* Selection Link */}
            <a href="#selection" className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
              {t.selection}
            </a>

            {navItems.slice(2).map(item => <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
                {item.label}
              </a>)}
            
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
              {navItems.slice(0, 2).map(item => <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </a>)}
              
              {/* Mobile Selection Link */}
              <a href="#selection" className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                {t.selection}
              </a>

              {navItems.slice(2).map(item => <a key={item.href} href={item.href} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </a>)}
              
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