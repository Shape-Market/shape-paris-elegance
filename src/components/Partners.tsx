import { useEffect, useRef, useState } from "react";

interface PartnersProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh';
}

const Partners = ({ currentLang }: PartnersProps) => {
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
      title: "Nos Partenaires",
      points: [
        "Plus de 40 ans de savoir-faire en fabrication haut de gamme",
        "Spécialisation en matériaux premium et alternatives écoresponsables",
        "Standards rigoureux, processus éthiques et innovants"
      ],
      imageAlt: "Usine partenaire de fabrication haut de gamme"
    },
    en: {
      title: "Our Partners",
      points: [
        "Over 40 years of expertise in high-end manufacturing",
        "Specialization in premium materials and eco-responsible alternatives",
        "Rigorous standards, ethical and innovative processes"
      ],
      imageAlt: "High-end manufacturing partner factory"
    },
    es: {
      title: "Nuestros Socios",
      points: [
        "Más de 40 años de experiencia en fabricación de alta gama",
        "Especialización en materiales premium y alternativas ecoresponsables",
        "Estándares rigurosos, procesos éticos e innovadores"
      ],
      imageAlt: "Fábrica asociada de fabricación de alta gama"
    },
    it: {
      title: "I Nostri Partner",
      points: [
        "Oltre 40 anni di esperienza nella produzione di alta gamma",
        "Specializzazione in materiali premium e alternative eco-responsabili",
        "Standard rigorosi, processi etici e innovativi"
      ],
      imageAlt: "Fabbrica partner di produzione di alta gamma"
    },
    pt: {
      title: "Nossos Parceiros",
      points: [
        "Mais de 40 anos de experiência em fabricação de alta qualidade",
        "Especialização em materiais premium e alternativas eco-responsáveis",
        "Padrões rigorosos, processos éticos e inovadores"
      ],
      imageAlt: "Fábrica parceira de fabricação de alta qualidade"
    },
    zh: {
      title: "我们的合作伙伴",
      points: [
        "超过40年高端制造专业经验",
        "专注于优质材料和环保替代品",
        "严格标准、道德与创新的生产流程"
      ],
      imageAlt: "高端制造合作伙伴工厂"
    }
  };

  const t = translations[currentLang];

  return (
    <section
      id="partners"
      ref={sectionRef}
      className={`py-20 md:py-28 bg-muted transition-opacity duration-1000 scroll-mt-20 ${
        isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 md:gap-12 lg:gap-16">
          {/* Text Content - Left Side */}
          <div className="w-full sm:w-1/2 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 tracking-tight">
              {t.title}
            </h2>
            
            <ul className="space-y-4 sm:space-y-6">
              {t.points.map((point, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-foreground rounded-full mt-2.5 shrink-0" />
                  <p className="font-body text-base sm:text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                    {point}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Image - Right Side */}
          <div className="w-full sm:w-1/2">
            <div className="aspect-[4/5] overflow-hidden bg-secondary/50 border border-border group luxury-hover h-full flex items-center justify-center">
              {/* Placeholder for partner factory image */}
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto mb-4 border-2 border-dashed border-foreground/30 rounded-lg flex items-center justify-center">
                  <svg 
                    className="w-10 h-10 text-foreground/30" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                    />
                  </svg>
                </div>
                <p className="text-sm text-foreground/50 font-sans">
                  {t.imageAlt}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
