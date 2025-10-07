import { useEffect, useRef, useState } from "react";

interface ExpertiseProps {
  currentLang: 'fr' | 'en' | 'es';
}

const Expertise = ({ currentLang }: ExpertiseProps) => {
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
      title: "Notre Expertise",
      subtitle: "Excellence & Tradition",
      stats: [
        { number: "50+", label: "Années d'Expérience" },
        { number: "100%", label: "Artisanat Français" },
        { number: "15", label: "Artisans Experts" }
      ],
      description: "Notre atelier parisien perpétue une tradition d'excellence depuis plus de cinq décennies. Chaque création reflète notre engagement envers la qualité, le raffinement et l'innovation."
    },
    en: {
      title: "Our Expertise",
      subtitle: "Excellence & Tradition",
      stats: [
        { number: "50+", label: "Years of Experience" },
        { number: "100%", label: "French Craftsmanship" },
        { number: "15", label: "Expert Artisans" }
      ],
      description: "Our Parisian workshop has perpetuated a tradition of excellence for over five decades. Each creation reflects our commitment to quality, refinement, and innovation."
    },
    es: {
      title: "Nuestra Experiencia",
      subtitle: "Excelencia y Tradición",
      stats: [
        { number: "50+", label: "Años de Experiencia" },
        { number: "100%", label: "Artesanía Francesa" },
        { number: "15", label: "Artesanos Expertos" }
      ],
      description: "Nuestro taller parisino perpetúa una tradición de excelencia desde hace más de cinco décadas. Cada creación refleja nuestro compromiso con la calidad, el refinamiento y la innovación."
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="expertise" 
      ref={sectionRef}
      className="py-32 bg-foreground text-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {t.title}
            </h2>
            <p className="font-display text-xl md:text-2xl font-light opacity-80">
              {t.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-16">
            {t.stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                  {stat.number}
                </div>
                <div className="font-body text-base md:text-lg opacity-80 font-light">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <p className="font-body text-lg md:text-xl text-center max-w-4xl mx-auto leading-relaxed opacity-90">
            {t.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
