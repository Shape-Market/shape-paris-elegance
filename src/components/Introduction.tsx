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
      text: "Un service complet de conception de mode et de maille offrant des solutions de bout en bout, du concept initial à la production finale. L'expertise en tendances, tissus et technologies de maille garantit la création de vêtements uniques et de haute qualité alliant style, fonctionnalité et coupe. L'équipe combine créativité et précision technique, offrant une approche méticuleuse de la conception, du patronage, de l'approvisionnement en matériaux, du prototypage et de la production."
    },
    en: {
      title: "About",
      text: "A full-service fashion and knitwear design offering end-to-end solutions, from initial concept to final production. Expertise in trends, fabrics, and knit technologies ensures the creation of unique, high-quality garments that blend style, functionality, and fit. The team combines creativity with technical precision, providing a meticulous approach to design, pattern making, material sourcing, prototyping, and production."
    },
    es: {
      title: "Acerca de",
      text: "Un servicio completo de diseño de moda y prendas de punto que ofrece soluciones integrales, desde el concepto inicial hasta la producción final. La experiencia en tendencias, tejidos y tecnologías de punto garantiza la creación de prendas únicas y de alta calidad que combinan estilo, funcionalidad y ajuste. El equipo combina creatividad con precisión técnica, proporcionando un enfoque meticuloso en el diseño, patronaje, abastecimiento de materiales, prototipado y producción."
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      ref={sectionRef}
      className={`py-32 bg-secondary transition-opacity duration-1000 ${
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
