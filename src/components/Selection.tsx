import { useEffect, useRef, useState } from "react";
import outerwearImg from "@/assets/selection-outerwear.jpg";
import knitwearImg from "@/assets/selection-knitwear.jpg";
import techwearImg from "@/assets/selection-techwear.jpg";

interface SelectionProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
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
          name: "Outerwear",
          description: "Spécialistes de l'outerwear premium, nous transformons vos designs en pièces d'exception. Grâce à notre expertise, chaque modèle est réalisé avec précision, qualité et fidèle à vos standards.",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Maîtrisant les gauges de 3 à 18, la maille technique aux textures toujours plus innovantes et le seamless, nous repoussons les limites techniques pour donner vie à votre créativité.",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "Techwear",
          description: "Alliant techniques avancées et technologies de pointe, nous réalisons vos modèles de techwear à la demande. Association de matières contrastées, embossage 3D, découpe laser ou tissage technique thermique : chaque pièce offre des possibilités techniques inédites pour concrétiser vos idées les plus ambitieuses.",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    },
    en: {
      title: "Our Selection",
      subtitle: "A selection of contemporary, timeless garments — always in tune with the present",
      categories: [
        {
          name: "Outerwear",
          description: "Premium outerwear specialists, we transform your designs into exceptional pieces. Through our expertise, each model is crafted with precision, quality and faithful to your standards.",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Mastering gauges from 3 to 18, technical knitwear with increasingly innovative textures and seamless construction, we push technical boundaries to bring your creativity to life.",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "Techwear",
          description: "Combining advanced techniques and cutting-edge technologies, we create your techwear models on demand. Contrasting material combinations, 3D embossing, laser cutting or technical thermal weaving: each piece offers unprecedented technical possibilities to realize your most ambitious ideas.",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    },
    es: {
      title: "Nuestra Selección",
      subtitle: "Una selección de prendas contemporáneas y atemporales — siempre en sintonía con el presente",
      categories: [
        {
          name: "Outerwear",
          description: "Especialistas en outerwear premium, transformamos sus diseños en piezas excepcionales. Gracias a nuestra experiencia, cada modelo se realiza con precisión, calidad y fiel a sus estándares.",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Dominando galgas de 3 a 18, punto técnico con texturas cada vez más innovadoras y sin costuras, empujamos los límites técnicos para dar vida a su creatividad.",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "Techwear",
          description: "Combinando técnicas avanzadas y tecnologías de vanguardia, realizamos sus modelos de techwear bajo demanda. Asociación de materiales contrastados, relieve 3D, corte láser o tejido técnico térmico: cada pieza ofrece posibilidades técnicas inéditas para concretar sus ideas más ambiciosas.",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    },
    it: {
      title: "La Nostra Selezione",
      subtitle: "Una selezione di capi contemporanei e senza tempo — sempre in sintonia con il presente",
      categories: [
        {
          name: "Outerwear",
          description: "Specialisti in outerwear premium, trasformiamo i vostri design in capi eccezionali. Grazie alla nostra esperienza, ogni modello è realizzato con precisione, qualità e fedele ai vostri standard.",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Padroneggiando calibri da 3 a 18, maglieria tecnica con texture sempre più innovative e senza cuciture, spingiamo i confini tecnici per dare vita alla vostra creatività.",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "Techwear",
          description: "Combinando tecniche avanzate e tecnologie all'avanguardia, realizziamo i vostri modelli techwear su richiesta. Associazione di materiali contrastanti, rilievo 3D, taglio laser o tessitura tecnica termica: ogni capo offre possibilità tecniche inedite per concretizzare le vostre idee più ambiziose.",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    },
    pt: {
      title: "Nossa Seleção",
      subtitle: "Uma seleção de peças contemporâneas e atemporais — sempre em sintonia com o presente",
      categories: [
        {
          name: "Outerwear",
          description: "Especialistas em outerwear premium, transformamos seus designs em peças excepcionais. Através de nossa expertise, cada modelo é realizado com precisão, qualidade e fiel aos seus padrões.",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Dominando calibres de 3 a 18, malha técnica com texturas cada vez mais inovadoras e construção sem costura, ultrapassamos os limites técnicos para dar vida à sua criatividade.",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "Techwear",
          description: "Combinando técnicas avançadas e tecnologias de ponta, criamos seus modelos de techwear sob demanda. Combinação de materiais contrastantes, relevo 3D, corte a laser ou tecelagem técnica térmica: cada peça oferece possibilidades técnicas inéditas para realizar suas ideias mais ambiciosas.",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    },
    zh: {
      title: "我们的精选系列",
      subtitle: "当代与永恒的服装精选——始终与当下保持同步",
      categories: [
        {
          name: "外套系列",
          description: "作为高端外套专家，我们将您的设计转化为卓越的作品。凭借我们的专业知识，每个款式都以精确、优质并忠于您的标准制作。",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "针织系列",
          description: "掌握3至18号针织技术，采用日益创新的质地和无缝结构的技术针织，我们突破技术界限，让您的创意焕发生机。",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "科技服装",
          description: "结合先进技术和尖端科技，我们按需制作您的科技服装款式。对比材料组合、3D压花、激光切割或技术热编织：每件作品都提供前所未有的技术可能性，实现您最雄心勃勃的想法。",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    },
    ar: {
      title: "تشكيلتنا",
      subtitle: "مجموعة من القطع المعاصرة والخالدة — دائماً في تناغم مع الحاضر",
      categories: [
        {
          name: "الملابس الخارجية",
          description: "متخصصون في الملابس الخارجية الفاخرة، نحول تصاميمكم إلى قطع استثنائية. بفضل خبرتنا، يتم تنفيذ كل موديل بدقة وجودة عالية وفقاً لمعاييركم.",
          image: outerwearImg,
          imageAlt: "Luxury outerwear collection - premium coats and jackets haute couture Paris fashion",
          type: "image"
        },
        {
          name: "التريكو",
          description: "نتقن الغرز من 3 إلى 18، والتريكو التقني بأنسجة مبتكرة باستمرار والبناء السلس، ندفع الحدود التقنية لإحياء إبداعاتكم.",
          image: knitwearImg,
          imageAlt: "Technical knitwear gauge 3-18 - seamless knit fashion production Paris",
          type: "image"
        },
        {
          name: "الملابس التقنية",
          description: "نجمع بين التقنيات المتقدمة والتكنولوجيا المتطورة لإنشاء موديلات الملابس التقنية حسب الطلب. مزيج من المواد المتباينة، والنقش ثلاثي الأبعاد، والقطع بالليزر أو النسيج الحراري التقني: كل قطعة تقدم إمكانيات تقنية غير مسبوقة لتحقيق أفكاركم الأكثر طموحاً.",
          image: techwearImg,
          imageAlt: "Techwear technical fashion - innovative fabric technology and 3D embossing Paris",
          type: "image"
        }
      ]
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="selection" 
      ref={sectionRef}
      className="py-16 scroll-mt-20"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6">
              {t.title}
            </h2>
            <p className="font-display text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground font-light max-w-4xl mx-auto px-4">
              {t.subtitle}
            </p>
          </div>

          <div className="space-y-16 sm:space-y-20 md:space-y-24 lg:space-y-32">
            {t.categories.map((category, index) => {
              const isImageRight = index % 2 === 0;
              
              return (
                <div 
                  key={index}
                  className={`flex flex-col sm:flex-row ${isImageRight ? '' : 'sm:flex-row-reverse'} gap-6 sm:gap-8 md:gap-12 lg:gap-16`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-full sm:w-1/2">
                    <div className="aspect-[4/5] overflow-hidden bg-grey-100 group luxury-hover h-full">
                      <img 
                        src={category.image}
                        alt={category.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale"
                      />
                    </div>
                  </div>
                  <div className="w-full sm:w-1/2 flex flex-col justify-center">
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6">
                      {category.name}
                    </h3>
                    <p className="font-body text-base sm:text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Selection;
