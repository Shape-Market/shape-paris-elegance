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
      text: "Un studio showroom parisien qui présente une sélection de produits innovants et intéressants, en parfaite adéquation avec les tendances du moment. Une approche unique alliant vision créative et savoir-faire d'excellence."
    },
    en: {
      title: "About",
      text: "A Parisian studio showroom presenting a selection of innovative and compelling products, perfectly aligned with current trends. A unique approach combining creative vision and excellence in craftsmanship."
    },
    es: {
      title: "Acerca de",
      text: "Un estudio showroom parisino que presenta una selección de productos innovadores e interesantes, en perfecta sintonía con las tendencias actuales. Un enfoque único que combina visión creativa y artesanía de excelencia."
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      ref={sectionRef}
      className={`py-32 bg-white transition-opacity duration-1000 ${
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
