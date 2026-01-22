import logoImage from "@/assets/logo-update.svg";

interface FooterProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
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
    it: {
      rights: "Tutti i diritti riservati",
      privacy: "Privacy",
      terms: "Termini"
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
    ar: {
      rights: "جميع الحقوق محفوظة",
      privacy: "الخصوصية",
      terms: "الشروط"
    }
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
      </div>
    </footer>
  );
};

export default Footer;
