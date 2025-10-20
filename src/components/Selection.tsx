import { useEffect, useRef, useState } from "react";
import outerwearImg from "@/assets/selection-outerwear.jpg";
import knitwearImg from "@/assets/selection-knitwear.jpg";
import techwearImg from "@/assets/selection-techwear.jpg";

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
          name: "Outerwear",
          description: "Spécialistes de l'outerwear premium, nous transformons vos designs en pièces d'exception. Grâce à notre expertise, chaque modèle est réalisé avec précision, qualité et fidèle à vos standards.",
          image: outerwearImg,
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Maîtrisant les gauges de 3 à 18, la maille technique aux textures toujours plus innovantes et le seamless, nous repoussons les limites techniques pour donner vie à votre créativité.",
          image: knitwearImg,
          type: "image"
        },
        {
          name: "Techwear",
          description: "Alliant techniques avancées et technologies de pointe, nous réalisons vos modèles de techwear à la demande. Association de matières contrastées, embossage 3D, découpe laser ou tissage technique thermique : chaque pièce offre des possibilités techniques inédites pour concrétiser vos idées les plus ambitieuses.",
          image: techwearImg,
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
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Mastering gauges from 3 to 18, technical knitwear with increasingly innovative textures and seamless construction, we push technical boundaries to bring your creativity to life.",
          image: knitwearImg,
          type: "image"
        },
        {
          name: "Techwear",
          description: "Combining advanced techniques and cutting-edge technologies, we create your techwear models on demand. Contrasting material combinations, 3D embossing, laser cutting or technical thermal weaving: each piece offers unprecedented technical possibilities to realize your most ambitious ideas.",
          image: techwearImg,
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
          type: "image"
        },
        {
          name: "Knitwear",
          description: "Dominando galgas de 3 a 18, punto técnico con texturas cada vez más innovadoras y sin costuras, empujamos los límites técnicos para dar vida a su creatividad.",
          image: knitwearImg,
          type: "image"
        },
        {
          name: "Techwear",
          description: "Combinando técnicas avanzadas y tecnologías de vanguardia, realizamos sus modelos de techwear bajo demanda. Asociación de materiales contrastados, relieve 3D, corte láser o tejido técnico térmico: cada pieza ofrece posibilidades técnicas inéditas para concretar sus ideas más ambiciosas.",
          image: techwearImg,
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

          <div className="space-y-24 lg:space-y-32">
            {t.categories.map((category, index) => {
              const isImageRight = index % 2 === 0;
              
              return (
                <div 
                  key={index}
                  className={`flex flex-col md:flex-row ${isImageRight ? '' : 'md:flex-row-reverse'} gap-8 md:gap-12 lg:gap-16`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-full md:w-1/2">
                    <div className="aspect-[4/5] overflow-hidden bg-grey-100 group luxury-hover h-full">
                      <img 
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale"
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
                      {category.name}
                    </h3>
                    <p className="font-body text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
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
