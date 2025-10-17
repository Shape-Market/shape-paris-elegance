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
      subtitle: "Développement de Produits",
      description: "Chaque pièce que nous développons incarne le savoir-faire français — précision, patience et passion.",
      additional: "Depuis notre studio parisien, nous développons des vêtements de luxe qui unissent vision créative et savoir-faire exceptionnel à travers l'Europe et l'Asie — bien au-delà du simple sourcing.",
      points: [
        "Connecté aux tendances européennes",
        "Sélection rigoureuse des matières",
        "Finitions impeccables",
        "Respect des traditions parisiennes"
      ]
    },
    en: {
      title: "Savoir-Faire",
      subtitle: "Product Development",
      description: "Every piece we develop embodies French savoir-faire — precision, patience, and passion.",
      additional: "From our Paris studio, we develop luxury garments that unite creative vision and exceptional craftsmanship across Europe and Asia — far beyond sourcing.",
      points: [
        "Connected to European trends",
        "Rigorous material selection",
        "Impeccable finishes",
        "Respect for Parisian traditions"
      ]
    },
    es: {
      title: "Saber Hacer",
      subtitle: "Desarrollo de Productos",
      description: "Cada pieza que desarrollamos encarna el savoir-faire francés — precisión, paciencia y pasión.",
      additional: "Desde nuestro estudio en París, desarrollamos prendas de lujo que unen visión creativa y artesanía excepcional en Europa y Asia — mucho más allá del simple abastecimiento.",
      points: [
        "Conectado a las tendencias europeas",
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
            <p className="font-body text-lg md:text-xl leading-relaxed mb-8 text-center">
              {t.additional}
            </p>
            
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
