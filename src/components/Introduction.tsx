import { useEffect, useRef, useState } from "react";
interface IntroductionProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}
const Introduction = ({
  currentLang
}: IntroductionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    }, {
      threshold: 0.1
    });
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
      title: "À Propos",
      text: "Un studio de développement produit proposant des solutions complètes, de l'idée initiale à la production finale. Forts de notre expertise, nous concevons et développons des produits innovants, en parfaite adéquation avec les exigences du marché."
    },
    en: {
      title: "About us",
      text: "A fashion design studio offering complete solutions, from initial concept to final production. Our expertise in trends, fabrics, and technologies ensures a selection of innovative, high-quality products, aligned with current trends."
    },
    es: {
      title: "Sobre nosotros",
      text: "Un estudio de diseño de moda que ofrece soluciones completas, desde el concepto inicial hasta la producción final. Nuestra experiencia en tendencias, tejidos y tecnologías garantiza una selección de productos innovadores y de alta calidad, alineados con las tendencias actuales."
    },
    it: {
      title: "Chi Siamo",
      text: "Uno studio di design di moda che offre soluzioni complete, dal concept iniziale alla produzione finale. La nostra esperienza in tendenze, tessuti e tecnologie garantisce una selezione di prodotti innovativi e di alta qualità, in linea con le tendenze attuali."
    },
    pt: {
      title: "Sobre nós",
      text: "Um estúdio de design de moda que oferece soluções completas, desde o conceito inicial até a produção final. Nossa experiência em tendências, tecidos e tecnologias garante uma seleção de produtos inovadores e de alta qualidade, alinhados com as tendências atuais."
    },
    zh: {
      title: "关于我们",
      text: "一家时装设计工作室，提供从初步概念到最终生产的完整解决方案。我们在趋势、面料和技术方面的专业知识确保提供创新、高品质的产品选择，与当前趋势保持一致。"
    },
    ar: {
      title: "من نحن",
      text: "استوديو تطوير منتجات يقدم حلولاً متكاملة، من الفكرة الأولية إلى الإنتاج النهائي. بفضل خبرتنا، نصمم ونطور منتجات مبتكرة تتماشى تماماً مع متطلبات السوق."
    }
  };
  const t = translations[currentLang];
  return <section id="introduction" ref={sectionRef} className={`py-16 bg-white transition-opacity duration-1000 scroll-mt-20 ${isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 lg:text-5xl">
            {t.title}
          </h2>
          <p className="font-sans text-lg md:text-xl leading-relaxed text-foreground/90">
            {t.text}
          </p>
        </div>
      </div>
    </section>;
};
export default Introduction;