import { useEffect, useRef, useState } from "react";

interface ExpertiseProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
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
        { number: "15+", label: "Années d'Expérience" },
        { number: "100%", label: "Verticalisé" },
        { number: "Innovation", label: "Produit" }
      ],
      description: "Avec plus de 15 ans d'expérience dans la mode haut de gamme, Shape Market s'appuie sur une structure entièrement verticalisée, assurant un suivi rigoureux de la conception à la production."
    },
    en: {
      title: "Our Expertise",
      subtitle: "Excellence & Tradition",
      stats: [
        { number: "15+", label: "Years of Experience" },
        { number: "100%", label: "Verticalized" },
        { number: "Innovation", label: "Product" }
      ],
      description: "With over 15 years in high-end fashion, Shape Market is entirely verticalized — from design to production — ensuring complete quality control."
    },
    es: {
      title: "Nuestra Experiencia",
      subtitle: "Excelencia y Tradición",
      stats: [
        { number: "15+", label: "Años de Experiencia" },
        { number: "100%", label: "Verticalizado" },
        { number: "Innovación", label: "Producto" }
      ],
      description: "Con más de 15 años en moda de alta gama, Shape Market está completamente verticalizado — desde el diseño hasta la producción — garantizando un control de calidad completo."
    },
    it: {
      title: "La Nostra Competenza",
      subtitle: "Eccellenza e Tradizione",
      stats: [
        { number: "15+", label: "Anni di Esperienza" },
        { number: "100%", label: "Verticalizzato" },
        { number: "Innovazione", label: "Prodotto" }
      ],
      description: "Con oltre 15 anni nella moda di alta gamma, Shape Market è completamente verticalizzato — dal design alla produzione — garantendo un controllo qualità completo."
    },
    pt: {
      title: "Nossa Experiência",
      subtitle: "Excelência e Tradição",
      stats: [
        { number: "15+", label: "Anos de Experiência" },
        { number: "100%", label: "Verticalizado" },
        { number: "Inovação", label: "Produto" }
      ],
      description: "Com mais de 15 anos em moda de alta gama, a Shape Market é totalmente verticalizada — do design à produção — garantindo controle total de qualidade."
    },
    zh: {
      title: "我们的专业能力",
      subtitle: "卓越与传统",
      stats: [
        { number: "15+", label: "年经验" },
        { number: "100%", label: "垂直整合" },
        { number: "创新", label: "产品" }
      ],
      description: "凭借在高端时尚领域超过15年的经验，Shape Market实现了从设计到生产的完全垂直整合，确保全程质量控制。"
    },
    ar: {
      title: "خبرتنا",
      subtitle: "التميز والتقاليد",
      stats: [
        { number: "15+", label: "سنوات الخبرة" },
        { number: "100%", label: "تكامل عمودي" },
        { number: "ابتكار", label: "المنتج" }
      ],
      description: "مع أكثر من 15 عاماً في مجال الأزياء الراقية، تتمتع Shape Market بهيكل متكامل عمودياً بالكامل، مما يضمن التتبع الدقيق من التصميم إلى الإنتاج."
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="expertise" 
      ref={sectionRef}
      className="-mt-8 md:-mt-20 -mb-12 md:-mb-32 lg:-mb-40 relative z-10 py-12 md:py-24 lg:py-32 bg-foreground text-background scroll-mt-20"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6">
              {t.title}
            </h2>
            <p className="font-display text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-light opacity-80">
              {t.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-16">
            {t.stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center flex flex-col items-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`font-display font-bold mb-4 min-h-[4rem] md:min-h-[5rem] lg:min-h-[6rem] flex items-center justify-center ${stat.number.length > 4 ? 'text-3xl md:text-4xl lg:text-5xl' : 'text-4xl md:text-5xl lg:text-6xl'}`}>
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
