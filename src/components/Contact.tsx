import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Clock } from "lucide-react";

interface ContactProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}

const Contact = ({ currentLang }: ContactProps) => {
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
      title: "Contactez-Nous",
      subtitle: "Pour rendez-vous ou demandes",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Lundi - Vendredi: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    en: {
      title: "Contact Us",
      subtitle: "For appointments or inquiries",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Monday - Friday: 9am - 8pm" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    es: {
      title: "Contáctenos",
      subtitle: "Para citas o consultas",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 París" },
        { icon: Clock, text: "Lunes - Viernes: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    it: {
      title: "Contattaci",
      subtitle: "Per appuntamenti o richieste",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Parigi" },
        { icon: Clock, text: "Lunedì - Venerdì: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    pt: {
      title: "Contate-nos",
      subtitle: "Para agendamentos ou consultas",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Segunda - Sexta: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    zh: {
      title: "联系我们",
      subtitle: "预约或咨询",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 巴黎" },
        { icon: Clock, text: "周一至周五：9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "للمواعيد أو الاستفسارات",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 باريس" },
        { icon: Clock, text: "الاثنين - الجمعة: 9 صباحاً - 8 مساءً" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ]
    }
  };

  const t = translations[currentLang];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-16 bg-secondary scroll-mt-20"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="max-w-4xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              {t.title}
            </h2>
            <p className="font-display text-lg md:text-xl text-muted-foreground font-light mb-12">
              {t.subtitle}
            </p>
            
            <div className="space-y-4">
              {t.details.map((detail, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <detail.icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p className="font-body text-base">{detail.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
