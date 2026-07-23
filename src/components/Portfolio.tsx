import { useEffect, useRef, useState } from "react";
import portfolioOuterwear from "@/assets/portfolio-outerwear.jpg";
import portfolioKnitwear from "@/assets/portfolio-knitwear.jpg";
import portfolioTechwear from "@/assets/portfolio-techwear.jpg";

interface PortfolioProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}

const Portfolio = ({ currentLang }: PortfolioProps) => {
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

    return () => observer.disconnect();
  }, []);

  const translations = {
    fr: {
      title: "Réalisations",
      subtitle: "Quelques exemples de notre savoir-faire appliqué à des projets exigeants.",
      projects: [
        {
          title: "Outerwear Premium",
          description: "Développement d'une ligne de manteaux et vestes haut de gamme pour une maison parisienne, du premier croquis à la production finale.",
          image: portfolioOuterwear,
          imageAlt: "Manteau outerwear premium en laine, réalisation Shape Market"
        },
        {
          title: "Maille Technique",
          description: "Création de pièces en maille technique et sans couture, maîtrisant les gauges 3 à 18 pour des finitions précises.",
          image: portfolioKnitwear,
          imageAlt: "Texture de maille technique sans couture, réalisation Shape Market"
        },
        {
          title: "Techwear Innovante",
          description: "Conception de pièces techwear associant tissages techniques, embossage 3D et découpe laser pour des résultats singuliers.",
          image: portfolioTechwear,
          imageAlt: "Tissu techwear technique avec embossage 3D, réalisation Shape Market"
        }
      ]
    },
    en: {
      title: "Projects",
      subtitle: "A selection of projects showcasing our expertise applied to demanding briefs.",
      projects: [
        {
          title: "Premium Outerwear",
          description: "Development of a high-end coat and jacket line for a Parisian house, from the first sketch to final production.",
          image: portfolioOuterwear,
          imageAlt: "Premium wool outerwear coat, Shape Market project"
        },
        {
          title: "Technical Knitwear",
          description: "Creation of seamless technical knit pieces, mastering gauges 3 to 18 for precise finishes.",
          image: portfolioKnitwear,
          imageAlt: "Seamless technical knit texture, Shape Market project"
        },
        {
          title: "Innovative Techwear",
          description: "Design of techwear pieces combining technical weaves, 3D embossing and laser cutting for unique results.",
          image: portfolioTechwear,
          imageAlt: "Technical techwear fabric with 3D embossing, Shape Market project"
        }
      ]
    },
    es: {
      title: "Proyectos",
      subtitle: "Una selección de proyectos que muestran nuestro know-how aplicado a briefs exigentes.",
      projects: [
        {
          title: "Outerwear Premium",
          description: "Desarrollo de una línea de abrigos y chaquetas de alta gama para una casa parisina, desde el primer boceto hasta la producción final.",
          image: portfolioOuterwear,
          imageAlt: "Abrigo outerwear premium en lana, proyecto Shape Market"
        },
        {
          title: "Punto Técnico",
          description: "Creación de piezas de punto técnico sin costuras, dominando galgas de 3 a 18 para acabados precisos.",
          image: portfolioKnitwear,
          imageAlt: "Textura de punto técnico sin costuras, proyecto Shape Market"
        },
        {
          title: "Techwear Innovadora",
          description: "Diseño de piezas techwear que combinan tejidos técnicos, relieve 3D y corte láser para resultados singulares.",
          image: portfolioTechwear,
          imageAlt: "Tela techwear técnica con relieve 3D, proyecto Shape Market"
        }
      ]
    },
    it: {
      title: "Progetti",
      subtitle: "Una selezione di progetti che mostrano il nostro know-how applicato a brief esigenti.",
      projects: [
        {
          title: "Outerwear Premium",
          description: "Sviluppo di una linea di cappotti e giacche di alta gamma per una casa parigina, dal primo schizzo alla produzione finale.",
          image: portfolioOuterwear,
          imageAlt: "Cappotto outerwear premium in lana, progetto Shape Market"
        },
        {
          title: "Maglieria Tecnica",
          description: "Creazione di pezzi in maglieria tecnica senza cuciture, padroneggiando calibri da 3 a 18 per finiture precise.",
          image: portfolioKnitwear,
          imageAlt: "Texture di maglieria tecnica senza cuciture, progetto Shape Market"
        },
        {
          title: "Techwear Innovativa",
          description: "Progettazione di pezzi techwear che combinano tessuti tecnici, rilievo 3D e taglio laser per risultati unici.",
          image: portfolioTechwear,
          imageAlt: "Tessuto techwear tecnico con rilievo 3D, progetto Shape Market"
        }
      ]
    },
    pt: {
      title: "Projetos",
      subtitle: "Uma seleção de projetos que demonstram nosso know-how aplicado a briefs exigentes.",
      projects: [
        {
          title: "Outerwear Premium",
          description: "Desenvolvimento de uma linha de casacos e jaquetas de alta qualidade para uma casa parisiense, do primeiro esboço à produção final.",
          image: portfolioOuterwear,
          imageAlt: "Casaco outerwear premium em lã, projeto Shape Market"
        },
        {
          title: "Malha Técnica",
          description: "Criação de peças em malha técnica sem costura, dominando calibres de 3 a 18 para acabamentos precisos.",
          image: portfolioKnitwear,
          imageAlt: "Textura de malha técnica sem costura, projeto Shape Market"
        },
        {
          title: "Techwear Inovadora",
          description: "Design de peças techwear combinando tecidos técnicos, relevo 3D e corte a laser para resultados únicos.",
          image: portfolioTechwear,
          imageAlt: "Tecido techwear técnico com relevo 3D, projeto Shape Market"
        }
      ]
    },
    zh: {
      title: "项目案例",
      subtitle: "展示我们将专业知识应用于高要求项目的精选案例。",
      projects: [
        {
          title: "高端外套",
          description: "为巴黎一家时装屋开发高端大衣和夹克系列，从初稿到最终生产。",
          image: portfolioOuterwear,
          imageAlt: "Shape Market 高端羊毛外套项目"
        },
        {
          title: "技术针织",
          description: "创作无缝技术针织作品，掌握3至18针距，实现精确整理。",
          image: portfolioKnitwear,
          imageAlt: "Shape Market 无缝技术针织纹理项目"
        },
        {
          title: "创新科技服装",
          description: "将技术织物、3D压花和激光切割相结合，设计独特的科技服装作品。",
          image: portfolioTechwear,
          imageAlt: "Shape Market 3D压花技术科技面料项目"
        }
      ]
    },
    ar: {
      title: "المشاريع",
      subtitle: "اختيار من المشاريع التي تُظهر خبرتنا المُطبقة على متطلبات صارمة.",
      projects: [
        {
          title: "الملابس الخارجية الفاخرة",
          description: "تطوير خط معاطف وسترات فاخرة لدار باريسية، من أول رسمة إلى الإنتاج النهائي.",
          image: portfolioOuterwear,
          imageAlt: "معطف خارجي فاخر من الصوف، مشروع Shape Market"
        },
        {
          title: "التريكو التقني",
          description: "إنشاء قطع تريكو تقنية بدون طبقات، مع إتقان الغرز من 3 إلى 18 لحصول على تشطيبات دقيقة.",
          image: portfolioKnitwear,
          imageAlt: "نسيج تريكو تقني بدون طبقات، مشروع Shape Market"
        },
        {
          title: "الملابس التقنية المبتكرة",
          description: "تصميم قطع تقنية تجمع بين الأنسجة التقنية والنقش ثلاثي الأبعاد والقطع بالليزر لنتائج فريدة.",
          image: portfolioTechwear,
          imageAlt: "قماش تقني بنقش ثلاثي الأبعاد، مشروع Shape Market"
        }
      ]
    }
  };

  const t = translations[currentLang];

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className={`py-16 md:py-24 bg-secondary scroll-mt-20 transition-opacity duration-1000 ${
        isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            {t.title}
          </h2>
          <p className="font-body text-base sm:text-lg md:text-xl text-muted-foreground font-light max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {t.projects.map((project, index) => (
            <div
              key={index}
              className="group bg-background border border-border overflow-hidden luxury-hover"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 tracking-tight">
                  {project.title}
                </h3>
                <p className="font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
