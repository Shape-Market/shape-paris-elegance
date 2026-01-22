import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import parisImage from "@/assets/paris-reaumur-bw.jpg";
import studioInterior1 from "@/assets/studio-interior-1.png";
import studioInterior2 from "@/assets/studio-interior-2.png";

interface ShowroomProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}

const Showroom = ({ currentLang }: ShowroomProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const images = [
    { src: parisImage, alt: "Shape Market showroom location - Rue Réaumur Paris 2nd arrondissement fashion district" },
    { src: studioInterior1, alt: "Shape Market studio interior - meeting room with fashion collections" },
    { src: studioInterior2, alt: "Shape Market studio workspace - design area with clothing racks" }
  ];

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const translations = {
    fr: {
      title: "Le Studio Produit",
      subtitle: "Au cœur de Paris, notre studio est un lieu d'échange et d'expertise, où créativité et savoir-faire se rencontrent.",
      caption: "(rue Réaumur, Paris)"
    },
    en: {
      title: "Our Showroom",
      subtitle: "In the heart of Paris, our showroom embodies the city's creative pulse and craftsmanship excellence",
      caption: "(rue Réaumur, Paris)"
    },
    es: {
      title: "Nuestro Showroom",
      subtitle: "En el corazón de París, nuestro showroom encarna el pulso creativo y la excelencia artesanal de la ciudad",
      caption: "(rue Réaumur, París)"
    },
    it: {
      title: "Il Nostro Showroom",
      subtitle: "Nel cuore di Parigi, il nostro showroom incarna il battito creativo e l'eccellenza artigianale della città",
      caption: "(rue Réaumur, Parigi)"
    },
    pt: {
      title: "Nosso Showroom",
      subtitle: "No coração de Paris, nosso showroom incorpora o pulso criativo e a excelência artesanal da cidade",
      caption: "(rue Réaumur, Paris)"
    },
    zh: {
      title: "我们的展厅",
      subtitle: "位于巴黎市中心，我们的展厅体现了这座城市的创意脉搏和工艺卓越",
      caption: "(rue Réaumur, 巴黎)"
    },
    ar: {
      title: "الاستوديو",
      subtitle: "في قلب باريس، استوديونا هو مكان للتبادل والخبرة، حيث يلتقي الإبداع بالحرفية.",
      caption: "(rue Réaumur, باريس)"
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="showroom" 
      ref={sectionRef}
      className="py-16 bg-white scroll-mt-20"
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
            <div className="relative">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={images[currentSlide].src}
                  alt={images[currentSlide].alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_30%] transition-opacity duration-500"
                />
              </div>
              
              {/* Navigation Arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full shadow-md transition-all duration-200 hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full shadow-md transition-all duration-200 hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      currentSlide === index ? 'bg-foreground w-4' : 'bg-foreground/40'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs italic text-muted-foreground mt-2 text-center">
              {t.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showroom;
