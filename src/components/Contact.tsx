import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactProps {
  currentLang: 'fr' | 'en' | 'es';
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
      subtitle: "Pour rendez-vous, collaborations ou demandes — nous vous accueillons dans notre showroom parisien",
      email: "contact@shapemarket.fr",
      phone: "+33 6 68 11 98 81",
      address: "123 Rue du Faubourg Saint-Honoré, Paris",
      cta: "Prendre Rendez-vous"
    },
    en: {
      title: "Contact Us",
      subtitle: "For appointments, collaborations, or inquiries — we welcome you to our Paris showroom",
      email: "contact@shapemarket.fr",
      phone: "+33 6 68 11 98 81",
      address: "123 Rue du Faubourg Saint-Honoré, Paris",
      cta: "Book an Appointment"
    },
    es: {
      title: "Contáctenos",
      subtitle: "Para citas, colaboraciones o consultas — le damos la bienvenida a nuestro showroom de París",
      email: "contact@shapemarket.fr",
      phone: "+33 6 68 11 98 81",
      address: "123 Rue du Faubourg Saint-Honoré, París",
      cta: "Reservar Cita"
    }
  };

  const t = translations[currentLang];

  const contactMethods = [
    { icon: Mail, label: t.email, href: `mailto:${t.email}` },
    { icon: Phone, label: t.phone, href: `tel:${t.phone}` },
    { icon: MapPin, label: t.address, href: "#showroom" }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-32"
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

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8 mb-12">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  className="flex items-center gap-6 p-6 border border-border hover:border-foreground transition-colors luxury-hover"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <method.icon className="w-6 h-6 flex-shrink-0" />
                  <span className="font-body text-lg">{method.label}</span>
                </a>
              ))}
            </div>

            <div className="text-center">
              <Button 
                size="lg"
                className="font-body text-base px-12 py-6 h-auto"
              >
                {t.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
