import { useEffect, useRef, useState } from "react";
import approachDesign from "@/assets/approach-design.jpg";
import approachSourcing from "@/assets/fabric-rolls-sourcing-sharp.jpg";
import approachProduction from "@/assets/approach-production.jpg";
interface SavoirFaireProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}
const SavoirFaire = ({
  currentLang
}: SavoirFaireProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    }, {
      threshold: 0.2
    });
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);
  const translations = {
    fr: {
      title: "Notre Approche",
      concepts: [{
        title: "Design de Produit et Développement",
        description: "Accompagnement des entreprises pour optimiser les processus et maximiser la création de valeur.",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "Sourcing Matériaux et Produits",
        description: "Sélection rigoureuse auprès de partenaires clés pour garantir la qualité et répondre aux exigences éco-responsables.",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "Gestion de Production et Logistique",
        description: "Suivi et coordination pour assurer l'excellence à chaque étape, de la production à la livraison.",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    },
    en: {
      title: "Our Approach",
      concepts: [{
        title: "Product Design and Development",
        description: "Helping businesses streamline processes and maximize value creation.",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "Sourcing Materials and Products",
        description: "Rigorous selection with key partners to guarantee quality and meet eco-responsible requirements.",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "Production Management & Logistic",
        description: "Monitoring and coordination to ensure excellence at every stage, from production to delivery.",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    },
    es: {
      title: "Nuestro Enfoque",
      concepts: [{
        title: "Diseño de Producto y Desarrollo",
        description: "Ayudando a las empresas a optimizar procesos y maximizar la creación de valor.",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "Abastecimiento de Materiales y Productos",
        description: "Selección rigurosa con socios clave para garantizar la calidad y cumplir con los requisitos eco-responsables.",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "Gestión de Producción y Logística",
        description: "Seguimiento y coordinación para asegurar la excelencia en cada etapa, desde la producción hasta la entrega.",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    },
    it: {
      title: "Il Nostro Approccio",
      concepts: [{
        title: "Design e Sviluppo Prodotto",
        description: "Aiutiamo le aziende a ottimizzare i processi e massimizzare la creazione di valore.",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "Approvvigionamento Materiali e Prodotti",
        description: "Selezione rigorosa con partner chiave per garantire la qualità e soddisfare i requisiti eco-responsabili.",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "Gestione Produzione e Logistica",
        description: "Monitoraggio e coordinamento per garantire l'eccellenza in ogni fase, dalla produzione alla consegna.",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    },
    pt: {
      title: "Nossa Abordagem",
      concepts: [{
        title: "Design e Desenvolvimento de Produto",
        description: "Ajudando empresas a otimizar processos e maximizar a criação de valor.",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "Fornecimento de Materiais e Produtos",
        description: "Seleção rigorosa com parceiros-chave para garantir qualidade e atender requisitos eco-responsáveis.",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "Gestão de Produção e Logística",
        description: "Monitoramento e coordenação para garantir excelência em cada etapa, da produção à entrega.",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    },
    zh: {
      title: "我们的方法",
      concepts: [{
        title: "产品设计与开发",
        description: "帮助企业优化流程并最大化价值创造。",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "材料和产品采购",
        description: "与关键合作伙伴进行严格筛选，以确保质量并满足环保要求。",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "生产管理与物流",
        description: "监控和协调，确保从生产到交付的每个阶段都达到卓越标准。",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    },
    ar: {
      title: "نهجنا",
      concepts: [{
        title: "تصميم وتطوير المنتجات",
        description: "مساعدة الشركات على تحسين العمليات وتعظيم خلق القيمة.",
        image: approachDesign,
        imageAlt: "Fashion design sketches and product development process - creative studio workspace Paris"
      }, {
        title: "توريد المواد والمنتجات",
        description: "اختيار دقيق مع شركاء رئيسيين لضمان الجودة وتلبية متطلبات المسؤولية البيئية.",
        image: approachSourcing,
        imageAlt: "Premium fabric rolls sourcing - luxury textile selection for haute couture fashion Paris"
      }, {
        title: "إدارة الإنتاج والخدمات اللوجستية",
        description: "المراقبة والتنسيق لضمان التميز في كل مرحلة، من الإنتاج إلى التسليم.",
        image: approachProduction,
        imageAlt: "Fashion production management and quality control - professional garment manufacturing Paris"
      }]
    }
  };
  const t = translations[currentLang];
  return <section id="savoir-faire" ref={sectionRef} className="py-16 bg-secondary scroll-mt-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 lg:text-5xl">
              {t.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {t.concepts.map((concept, index) => <div key={index} className="group" style={{
            transitionDelay: `${index * 100}ms`
          }}>
                <div className="overflow-hidden rounded-lg mb-6 aspect-[4/3]">
                  <img src={concept.image} alt={concept.imageAlt} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-4">
                  {concept.title}
                </h3>
                <p className="font-body text-sm md:text-base leading-relaxed text-muted-foreground">
                  {concept.description}
                </p>
              </div>)}
          </div>
        </div>
      </div>
    </section>;
};
export default SavoirFaire;