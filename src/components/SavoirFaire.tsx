import { useEffect, useRef, useState } from "react";

interface SavoirFaireProps {
  currentLang: 'fr' | 'en' | 'es';
}

const SavoirFaire = ({ currentLang }: SavoirFaireProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const translations = {
    fr: {
      title: "Savoir-Faire",
      subtitle: "L'Art de la Confection",
      description: "Chaque pièce est le fruit d'une expertise transmise de génération en génération. Nos artisans parisiens maîtrisent les techniques ancestrales pour créer des vêtements d'exception qui transcendent les modes éphémères.",
      points: [
        "Couture main traditionnelle",
        "Sélection rigoureuse des matières",
        "Finitions impeccables",
        "Respect des traditions parisiennes"
      ]
    },
    en: {
      title: "Savoir-Faire",
      subtitle: "The Art of Craftsmanship",
      description: "Each piece is the result of expertise passed down through generations. Our Parisian artisans master ancestral techniques to create exceptional garments that transcend fleeting trends.",
      points: [
        "Traditional hand sewing",
        "Rigorous material selection",
        "Impeccable finishes",
        "Respect for Parisian traditions"
      ]
    },
    es: {
      title: "Saber Hacer",
      subtitle: "El Arte de la Confección",
      description: "Cada pieza es el resultado de una experiencia transmitida de generación en generación. Nuestros artesanos parisinos dominan las técnicas ancestrales para crear prendas excepcionales que trascienden las modas efímeras.",
      points: [
        "Costura a mano tradicional",
        "Selección rigurosa de materiales",
        "Acabados impecables",
        "Respeto por las tradiciones parisinas"
      ]
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="savoir-faire" 
      ref={sectionRef}
      className="py-32 bg-secondary"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {t.title}
            </h2>
            <p className="font-display text-xl md:text-2xl text-muted-foreground font-light">
              {t.subtitle}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="font-body text-lg md:text-xl leading-relaxed mb-12 text-center">
              {t.description}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {t.points.map((point, index) => (
                <div 
                  key={index}
                  className="border-l-2 border-foreground pl-6 py-2"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <p className="font-body text-lg">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SavoirFaire;
