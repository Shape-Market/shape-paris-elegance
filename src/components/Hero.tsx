import { useEffect, useState } from "react";
import heroImage from "@/assets/shape-market-office.svg";
import heroLogo from "@/assets/logo-update.svg";
interface HeroProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}
const Hero = ({
  currentLang
}: HeroProps) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const translations = {
    fr: {
      title: "Shape Market",
      headline: "Shape Market — Studio de Développement Produit Mode de Luxe",
      description: "Née à Paris et façonnée avec savoir-faire"
    },
    en: {
      title: "Shape Market",
      headline: "Shape Market — Luxury Fashion Product Development Studio",
      description: "Born in Paris and crafted with savoir-faire"
    },
    es: {
      title: "Shape Market",
      headline: "Shape Market — Estudio de Desarrollo de Producto de Moda de Lujo",
      description: "Nacida en París y elaborada con savoir-faire"
    },
    it: {
      title: "Shape Market",
      headline: "Shape Market — Studio di Sviluppo Prodotto Moda di Lusso",
      description: "Nata a Parigi e creata con savoir-faire"
    },
    pt: {
      title: "Shape Market",
      headline: "Shape Market — Estúdio de Desenvolvimento de Produto de Moda de Luxo",
      description: "Nascida em Paris e criada com savoir-faire"
    },
    zh: {
      title: "Shape Market",
      headline: "Shape Market — 奢华时尚产品开发工作室",
      description: "诞生于巴黎，以法式工艺精心打造"
    },
    ar: {
      title: "Shape Market",
      headline: "Shape Market — استوديو تطوير منتجات الأزياء الفاخرة",
      description: "وُلدت في باريس وصُنعت بالحرفية الفرنسية"
    }
  };
  const t = translations[currentLang];
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Luxury fashion craftsmanship detail - premium fabric and haute couture techniques by Shape Market Paris" className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/30 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center pt-20">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <img src={heroLogo} alt="Shape Market" className="h-64 md:h-96 lg:h-[28rem] w-auto mx-auto mb-6" />
          <h1 className="font-display text-xl md:text-2xl lg:text-3xl font-medium tracking-wide max-w-3xl mx-auto mb-4 text-foreground">
            {t.headline}
          </h1>
          <p className="font-body text-base md:text-lg max-w-2xl mx-auto text-foreground font-light">
            {t.description}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-foreground/30" />
        </div>
      </div>
    </section>;
};
export default Hero;