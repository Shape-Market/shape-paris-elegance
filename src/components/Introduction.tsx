import { useEffect, useRef, useState } from "react";

interface IntroductionProps {
  currentLang: 'fr' | 'en' | 'es';
}

const Introduction = ({ currentLang }: IntroductionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const translations = {
    fr: {
      title: "À propos",
      text: "Un studio de conception de mode offrant des solutions complètes, du concept initial à la production finale. Notre expertise en tendances, tissus et technologies garantit une sélection de produits innovants et de haute qualité, en phase avec les tendances du moment."
    },
    en: {
      title: "About",
      text: "A fashion design studio offering complete solutions, from initial concept to final production. Our expertise in trends, fabrics, and technologies ensures a selection of innovative, high-quality products, aligned with current trends."
    },
    es: {
      title: "Acerca de",
      text: "Un estudio de diseño de moda que ofrece soluciones completas, desde el concepto inicial hasta la producción final. Nuestra experiencia en tendencias, tejidos y tecnologías garantiza una selección de productos innovadores y de alta calidad, alineados con las tendencias actuales."
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      ref={sectionRef}
      className={`py-16 bg-white transition-opacity duration-1000 ${
        isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
            {t.title}
          </h2>
          <p className="font-sans text-lg md:text-xl leading-relaxed text-foreground/90">
            {t.text}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
