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
      title: "Shape Market",
      subtitle: "Bureau de Développement de Produits à Paris",
      description: "Mode de luxe pour femmes, née à Paris et façonnée avec savoir-faire"
    },
    en: {
      title: "Shape Market",
      subtitle: "Product Development Office in Paris",
      description: "Luxury fashion for women, born in Paris and crafted with savoir-faire"
    },
    es: {
      title: "Shape Market",
      subtitle: "Oficina de Desarrollo de Productos en París",
      description: "Moda de lujo para mujeres, nacida en París y elaborada con savoir-faire"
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
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light mb-6 tracking-[0.2em] uppercase">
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
