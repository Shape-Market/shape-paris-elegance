import { useEffect, useRef, useState } from "react";
import doubleFaceImg from "@/assets/fabric-double-face.jpg";
import leatherImg from "@/assets/fabric-leather.jpg";
import knitwearImg from "@/assets/fabric-knitwear.jpg";

interface SelectionProps {
  currentLang: 'fr' | 'en' | 'es';
}

const Selection = ({ currentLang }: SelectionProps) => {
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
      title: "Notre Sélection",
      subtitle: "Une sélection de pièces contemporaines et intemporelles — toujours en phase avec le présent",
      categories: [
        {
          name: "Double Face",
          description: "Cachemire et laine de qualité exceptionnelle",
          image: doubleFaceImg
        },
        {
          name: "Cuir & Daim",
          description: "Peaux nobles sélectionnées avec soin",
          image: leatherImg
        },
        {
          name: "Maille",
          description: "Tricot raffiné et intemporel",
          image: knitwearImg
        }
      ]
    },
    en: {
      title: "Our Selection",
      subtitle: "A selection of contemporary, timeless garments — always in tune with the present",
      categories: [
        {
          name: "Double Face",
          description: "Exceptional quality cashmere and wool",
          image: doubleFaceImg
        },
        {
          name: "Leather & Suede",
          description: "Noble skins carefully selected",
          image: leatherImg
        },
        {
          name: "Knitwear",
          description: "Refined and timeless knit",
          image: knitwearImg
        }
      ]
    },
    es: {
      title: "Nuestra Selección",
      subtitle: "Una selección de prendas contemporáneas y atemporales — siempre en sintonía con el presente",
      categories: [
        {
          name: "Doble Cara",
          description: "Cachemira y lana de calidad excepcional",
          image: doubleFaceImg
        },
        {
          name: "Cuero & Ante",
          description: "Pieles nobles seleccionadas con cuidado",
          image: leatherImg
        },
        {
          name: "Tejido",
          description: "Punto refinado y atemporal",
          image: knitwearImg
        }
      ]
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="selection" 
      ref={sectionRef}
      className="py-32"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {t.title}
            </h2>
            <p className="font-display text-xl md:text-2xl text-muted-foreground font-light max-w-4xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {t.categories.map((category, index) => (
              <div 
                key={index}
                className="group luxury-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="aspect-square overflow-hidden mb-6 bg-grey-100">
                  <img 
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
                  {category.name}
                </h3>
                <p className="font-body text-base md:text-lg text-muted-foreground font-light">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Selection;
