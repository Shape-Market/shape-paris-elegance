import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, Mail } from "lucide-react";
import parisImage from "@/assets/paris-location.jpg";

interface ShowroomProps {
  currentLang: 'fr' | 'en' | 'es';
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
      title: "Notre Showroom",
      subtitle: "Au cœur de Paris, notre showroom incarne le pouls créatif et l'excellence artisanale de la ville",
      address: "110 Rue Réaumur",
      city: "75002 Paris, France",
      hours: "Lun - Sam: 10h - 19h",
      phone: "contact@shapemarket.fr",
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
      phone: "contact@shapemarket.fr",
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
      phone: "contact@shapemarket.fr",
      appointmentLabel: "Con Cita Previa",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 París" },
        { icon: Clock, text: "Lunes - Sábado: 10h - 19h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="showroom" 
      ref={sectionRef}
      className="py-32 bg-secondary"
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

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src={parisImage}
                alt="Paris location"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-8">
              {t.details.map((detail, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <detail.icon className="w-6 h-6 mt-1 flex-shrink-0" />
                  <p className="font-body text-lg">{detail.text}</p>
                </div>
              ))}
              
              <div className="pt-4 border-t border-border">
                <p className="font-body text-base text-muted-foreground italic">
                  {t.appointmentLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showroom;
