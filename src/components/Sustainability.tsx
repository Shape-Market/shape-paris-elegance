import { useEffect, useRef, useState } from "react";

interface SustainabilityProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}

const Sustainability = ({ currentLang }: SustainabilityProps) => {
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
      title: "Développement Durable",
      text: "Nos usines partenaires s'engagent à produire de manière responsable et rigoureuse, en privilégiant des matériaux durables et une fabrication artisanale en petites séries. Grâce à leurs principales certifications internationales, elles garantissent qualité, traçabilité et respect de l'environnement. Elles assurent également des conditions de travail sûres, éthiques et équitables, reflétant un engagement durable en faveur de l'excellence et de la responsabilité dans la production de prêt-à-porter de luxe.",
      environmental: "Environnement",
      social: "Social & Éthique"
    },
    en: {
      title: "Sustainable Development",
      text: "Our partner factories are committed to responsible and rigorous production, prioritizing sustainable materials and artisanal small-batch manufacturing. Through their main international certifications, they guarantee quality, traceability and environmental respect. They also ensure safe, ethical and fair working conditions, reflecting a lasting commitment to excellence and responsibility in luxury ready-to-wear production.",
      environmental: "Environment",
      social: "Social & Ethics"
    },
    es: {
      title: "Desarrollo Sostenible",
      text: "Nuestras fábricas asociadas se comprometen a producir de manera responsable y rigurosa, priorizando materiales sostenibles y fabricación artesanal en pequeñas series. A través de sus principales certificaciones internacionales, garantizan calidad, trazabilidad y respeto al medio ambiente. También aseguran condiciones de trabajo seguras, éticas y equitativas, reflejando un compromiso duradero con la excelencia y la responsabilidad en la producción de prêt-à-porter de lujo.",
      environmental: "Medio Ambiente",
      social: "Social y Ética"
    },
    it: {
      title: "Sviluppo Sostenibile",
      text: "Le nostre fabbriche partner si impegnano a produrre in modo responsabile e rigoroso, privilegiando materiali sostenibili e una produzione artigianale in piccole serie. Attraverso le loro principali certificazioni internazionali, garantiscono qualità, tracciabilità e rispetto dell'ambiente. Assicurano inoltre condizioni di lavoro sicure, etiche ed eque, riflettendo un impegno duraturo verso l'eccellenza e la responsabilità nella produzione di prêt-à-porter di lusso.",
      environmental: "Ambiente",
      social: "Sociale ed Etica"
    },
    pt: {
      title: "Desenvolvimento Sustentável",
      text: "Nossas fábricas parceiras estão comprometidas em produzir de forma responsável e rigorosa, priorizando materiais sustentáveis e fabricação artesanal em pequenas séries. Através de suas principais certificações internacionais, garantem qualidade, rastreabilidade e respeito ao meio ambiente. Também asseguram condições de trabalho seguras, éticas e justas, refletindo um compromisso duradouro com a excelência e responsabilidade na produção de prêt-à-porter de luxo.",
      environmental: "Meio Ambiente",
      social: "Social e Ética"
    },
    zh: {
      title: "可持续发展",
      text: "我们的合作工厂致力于负责任和严格的生产，优先使用可持续材料和小批量手工制造。通过其主要国际认证，保证质量、可追溯性和环境保护。还确保安全、道德和公平的工作条件，体现对奢侈成衣生产卓越和责任的持久承诺。",
      environmental: "环境",
      social: "社会与道德"
    },
    ar: {
      title: "التنمية المستدامة",
      text: "تلتزم مصانعنا الشريكة بالإنتاج المسؤول والصارم، مع إعطاء الأولوية للمواد المستدامة والتصنيع الحرفي بدفعات صغيرة. من خلال شهاداتها الدولية الرئيسية، تضمن الجودة والتتبع واحترام البيئة. كما تضمن ظروف عمل آمنة وأخلاقية وعادلة، مما يعكس التزاماً دائماً بالتميز والمسؤولية في إنتاج الأزياء الجاهزة الفاخرة.",
      environmental: "البيئة",
      social: "الاجتماعي والأخلاقي"
    }
  };

  const t = translations[currentLang];

  const environmentalCerts = [
    { name: "ISO 14001", desc: "Environmental Management" },
    { name: "HIGG", desc: "Sustainability Index" },
    { name: "OEKO-TEX®", desc: "Standard 100" },
    { name: "RWS", desc: "Responsible Wool" },
    { name: "OCS", desc: "Organic Content" },
    { name: "RCS", desc: "Recycled Claim" }
  ];

  const socialCerts = [
    { name: "ISO 45001", desc: "Health & Safety" },
    { name: "SA8000", desc: "Social Accountability" }
  ];

  return (
    <section
      id="sustainability"
      ref={sectionRef}
      className={`-mt-16 md:-mt-20 py-20 md:py-28 bg-muted transition-opacity duration-1000 scroll-mt-20 ${
        isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Title - Centered */}
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight text-foreground">
            {t.title}
          </h2>
          <p className="font-body text-base sm:text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            {t.text}
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {/* Environmental Certifications */}
          <div className="bg-background p-6 md:p-8 border border-border">
            <h3 className="font-display text-lg md:text-xl font-bold mb-6 text-foreground tracking-tight text-center">
              {t.environmental}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {environmentalCerts.map((cert, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center justify-center p-4 bg-muted/50 hover:bg-muted transition-colors duration-300"
                >
                  <span className="font-display text-sm md:text-base font-bold text-foreground tracking-tight">
                    {cert.name}
                  </span>
                  <span className="font-body text-xs text-muted-foreground mt-1 text-center font-light">
                    {cert.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Certifications */}
          <div className="bg-background p-6 md:p-8 border border-border">
            <h3 className="font-display text-lg md:text-xl font-bold mb-6 text-foreground tracking-tight text-center">
              {t.social}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {socialCerts.map((cert, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center justify-center p-6 bg-muted/50 hover:bg-muted transition-colors duration-300"
                >
                  <span className="font-display text-base md:text-lg font-bold text-foreground tracking-tight">
                    {cert.name}
                  </span>
                  <span className="font-body text-xs text-muted-foreground mt-1 text-center font-light">
                    {cert.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
