interface FooterProps {
  currentLang: 'fr' | 'en' | 'es';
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
    }
  };

  const t = translations[currentLang];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display text-2xl font-semibold">
            SHAPE MARKET
          </div>
          
          <div className="flex gap-8 font-body text-sm">
            <a href="#" className="hover:text-grey-600 transition-colors">
              {t.privacy}
            </a>
            <a href="#" className="hover:text-grey-600 transition-colors">
              {t.terms}
            </a>
          </div>
        </div>
        
        <div className="luxury-divider my-8" />
        
        <div className="text-center font-body text-sm text-muted-foreground">
          © {currentYear} Shape Market. {t.rights}.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
