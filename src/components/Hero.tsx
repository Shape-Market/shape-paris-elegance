import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-craftsmanship.jpg";

interface HeroProps {
  currentLang: 'fr' | 'en' | 'es';
}

const Hero = ({ currentLang }: HeroProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const translations = {
    fr: {
      title: "L'Excellence Parisienne",
      subtitle: "Artisanat de Luxe pour Femmes",
      description: "Découvrez notre savoir-faire unique dans la confection de vêtements d'exception"
    },
    en: {
      title: "Parisian Excellence",
      subtitle: "Luxury Craftsmanship for Women",
      description: "Discover our unique expertise in creating exceptional garments"
    },
    es: {
      title: "Excelencia Parisina",
      subtitle: "Artesanía de Lujo para Mujeres",
      description: "Descubra nuestra experiencia única en la creación de prendas excepcionales"
    }
  };

  const t = translations[currentLang];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury craftsmanship"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center pt-20">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            {t.title}
          </h1>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl font-light mb-8 text-muted-foreground">
            {t.subtitle}
          </p>
          <p className="font-body text-base md:text-lg max-w-2xl mx-auto text-muted-foreground font-light">
            {t.description}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-foreground/30" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
