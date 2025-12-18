import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, Mail } from "lucide-react";
import parisImage from "@/assets/paris-reaumur-bw.jpg";

interface ShowroomProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh';
}

const Showroom = ({ currentLang }: ShowroomProps) => {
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
      title: "Le Studio Produit",
      subtitle: "Au cœur de Paris, notre studio est un lieu d'échange et d'expertise, où créativité et savoir-faire se rencontrent.",
      address: "110 Rue Réaumur",
      city: "75002 Paris, France",
      hours: "Lun - Sam: 10h - 19h",
      appointmentLabel: "Sur Rendez-vous",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Lundi - Samedi: 10h - 19h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    en: {
      title: "Our Showroom",
      subtitle: "In the heart of Paris, our showroom embodies the city's creative pulse and craftsmanship excellence",
      address: "110 Rue Réaumur",
      city: "75002 Paris, France",
      hours: "Mon - Sat: 10am - 7pm",
      appointmentLabel: "By Appointment",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Monday - Saturday: 10am - 7pm" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    es: {
      title: "Nuestro Showroom",
      subtitle: "En el corazón de París, nuestro showroom encarna el pulso creativo y la excelencia artesanal de la ciudad",
      address: "110 Rue Réaumur",
      city: "75002 París, Francia",
      hours: "Lun - Sáb: 10h - 19h",
      appointmentLabel: "Con Cita Previa",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 París" },
        { icon: Clock, text: "Lunes - Sábado: 10h - 19h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    it: {
      title: "Il Nostro Showroom",
      subtitle: "Nel cuore di Parigi, il nostro showroom incarna il battito creativo e l'eccellenza artigianale della città",
      address: "110 Rue Réaumur",
      city: "75002 Parigi, Francia",
      hours: "Lun - Sab: 10h - 19h",
      appointmentLabel: "Su Appuntamento",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Parigi" },
        { icon: Clock, text: "Lunedì - Sabato: 10h - 19h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    pt: {
      title: "Nosso Showroom",
      subtitle: "No coração de Paris, nosso showroom incorpora o pulso criativo e a excelência artesanal da cidade",
      address: "110 Rue Réaumur",
      city: "75002 Paris, França",
      hours: "Seg - Sáb: 10h - 19h",
      appointmentLabel: "Com Hora Marcada",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Segunda - Sábado: 10h - 19h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    zh: {
      title: "我们的展厅",
      subtitle: "位于巴黎市中心，我们的展厅体现了这座城市的创意脉搏和工艺卓越",
      address: "110 Rue Réaumur",
      city: "75002 巴黎，法国",
      hours: "周一至周六：10h - 19h",
      appointmentLabel: "需预约",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 巴黎" },
        { icon: Clock, text: "周一至周六：10h - 19h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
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
            <div className="aspect-[16/9] overflow-hidden">
              <img 
                src={parisImage}
                alt="Shape Market showroom location - Rue Réaumur Paris 2nd arrondissement fashion district"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs italic text-muted-foreground mt-2 text-center">
              (rue Réaumur, Paris)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showroom;
