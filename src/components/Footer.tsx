import type { Language } from "@/lib/i18n";
import { Link } from "react-router-dom";
import logoImage from "@/assets/logo-update.svg";
import { legalUi } from "@/lib/legalContent";
import { OPEN_CONSENT_EVENT } from "@/components/ConsentBanner";

interface FooterProps {
  currentLang: Language;
}

const Footer = ({ currentLang }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const translations = {
    fr: {
      rights: "Tous droits réservés",
      privacy: "Confidentialité",
      terms: "Conditions"
    },
    en: {
      rights: "All rights reserved",
      privacy: "Privacy",
      terms: "Terms"
    },
    es: {
      rights: "Todos los derechos reservados",
      privacy: "Privacidad",
      terms: "Términos"
    },
    pt: {
      rights: "Todos os direitos reservados",
      privacy: "Privacidade",
      terms: "Termos"
    },
    zh: {
      rights: "版权所有",
      privacy: "隐私政策",
      terms: "条款"
    },
  };

  const t = translations[currentLang];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 lg:px-12 py-12">
        <div className="flex justify-center items-center">
          <img 
            src={logoImage} 
            alt="Shape Market" 
            className="h-36 md:h-48 w-auto"
          />
        </div>
        
        <div className="luxury-divider my-8" />
        
        <div className="text-center font-body text-sm text-muted-foreground">
          © {currentYear} Shape Market. {t.rights}.
        </div>
        <nav className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 font-body text-sm text-muted-foreground">
          <Link to={`/${currentLang}/legal`} className="hover:text-foreground transition-colors">
            {legalUi[currentLang].legal}
          </Link>
          <Link to={`/${currentLang}/privacy`} className="hover:text-foreground transition-colors">
            {legalUi[currentLang].privacy}
          </Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
            className="hover:text-foreground transition-colors"
          >
            {legalUi[currentLang].manageCookies}
          </button>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
