import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface ContactProps {
  currentLang: 'fr' | 'en' | 'es' | 'it' | 'pt' | 'zh' | 'ar';
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = ({ currentLang }: ContactProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
      ],
      form: {
        name: "Nom",
        email: "Email",
        subject: "Sujet",
        message: "Message",
        submit: "Envoyer",
        nameError: "Veuillez saisir votre nom",
        emailError: "Veuillez saisir un email valide",
        subjectError: "Veuillez saisir un sujet",
        messageError: "Votre message doit contenir au moins 20 caractères",
        success: "Merci pour votre message. Nous vous recontacterons rapidement.",
        mailSubject: "Demande de contact Shape Market"
      }
    },
    en: {
      title: "Contact Us",
      subtitle: "For appointments or inquiries",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Monday - Friday: 9am - 8pm" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ],
      form: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        submit: "Send",
        nameError: "Please enter your name",
        emailError: "Please enter a valid email",
        subjectError: "Please enter a subject",
        messageError: "Your message must be at least 20 characters",
        success: "Thank you for your message. We will get back to you soon.",
        mailSubject: "Contact request from Shape Market"
      }
    },
    es: {
      title: "Contáctenos",
      subtitle: "Para citas o consultas",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 París" },
        { icon: Clock, text: "Lunes - Viernes: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ],
      form: {
        name: "Nombre",
        email: "Email",
        subject: "Asunto",
        message: "Mensaje",
        submit: "Enviar",
        nameError: "Por favor, introduzca su nombre",
        emailError: "Por favor, introduzca un email válido",
        subjectError: "Por favor, introduzca un asunto",
        messageError: "Su mensaje debe tener al menos 20 caracteres",
        success: "Gracias por su mensaje. Nos pondremos en contacto con usted pronto.",
        mailSubject: "Solicitud de contacto Shape Market"
      }
    },
    it: {
      title: "Contattaci",
      subtitle: "Per appuntamenti o richieste",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Parigi" },
        { icon: Clock, text: "Lunedì - Venerdì: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ],
      form: {
        name: "Nome",
        email: "Email",
        subject: "Oggetto",
        message: "Messaggio",
        submit: "Invia",
        nameError: "Inserisci il tuo nome",
        emailError: "Inserisci un'email valida",
        subjectError: "Inserisci un oggetto",
        messageError: "Il messaggio deve contenere almeno 20 caratteri",
        success: "Grazie per il tuo messaggio. Ti ricontatteremo presto.",
        mailSubject: "Richiesta di contatto Shape Market"
      }
    },
    pt: {
      title: "Contate-nos",
      subtitle: "Para agendamentos ou consultas",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 Paris" },
        { icon: Clock, text: "Segunda - Sexta: 9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ],
      form: {
        name: "Nome",
        email: "Email",
        subject: "Assunto",
        message: "Mensagem",
        submit: "Enviar",
        nameError: "Por favor, insira seu nome",
        emailError: "Por favor, insira um email válido",
        subjectError: "Por favor, insira um assunto",
        messageError: "Sua mensagem deve ter pelo menos 20 caracteres",
        success: "Obrigado pela sua mensagem. Entraremos em contato em breve.",
        mailSubject: "Pedido de contacto Shape Market"
      }
    },
    zh: {
      title: "联系我们",
      subtitle: "预约或咨询",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 巴黎" },
        { icon: Clock, text: "周一至周五：9h - 20h" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ],
      form: {
        name: "姓名",
        email: "邮箱",
        subject: "主题",
        message: "留言",
        submit: "发送",
        nameError: "请输入您的姓名",
        emailError: "请输入有效的邮箱",
        subjectError: "请输入主题",
        messageError: "留言至少需要20个字符",
        success: "感谢您的留言。我们会尽快与您联系。",
        mailSubject: "Shape Market 联系请求"
      }
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "للمواعيد أو الاستفسارات",
      details: [
        { icon: MapPin, text: "110 Rue Réaumur, 75002 باريس" },
        { icon: Clock, text: "الاثنين - الجمعة: 9 صباحاً - 8 مساءً" },
        { icon: Mail, text: "contact@shapemarket.fr" }
      ],
      form: {
        name: "الاسم",
        email: "البريد الإلكتروني",
        subject: "الموضوع",
        message: "الرسالة",
        submit: "إرسال",
        nameError: "الرجاء إدخال اسمك",
        emailError: "الرجاء إدخال بريد إلكتروني صحيح",
        subjectError: "الرجاء إدخال الموضوع",
        messageError: "يجب أن تحتوي الرسالة على 20 حرفاً على الأقل",
        success: "شكراً لرسالتك. سنتواصل معك قريباً.",
        mailSubject: "طلب تواصل مع Shape Market"
      }
    }
  };

  const t = translations[currentLang];

  const onSubmit = (data: FormData) => {
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    const subject = encodeURIComponent(`${t.form.mailSubject} — ${data.subject}`);
    window.location.href = `mailto:contact@shapemarket.fr?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    reset();
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 md:py-24 bg-secondary scroll-mt-20"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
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

            <div className="bg-background p-6 md:p-8 border border-border">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <CheckCircle className="w-12 h-12 mb-4 text-grey-600" />
                  <p className="font-body text-lg font-light">{t.form.success}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  <div>
                    <Label htmlFor="name" className="font-body text-sm font-medium mb-2 block">
                      {t.form.name}
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      {...register('name', { required: t.form.nameError })}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      className="rounded-none"
                    />
                    {errors.name && (
                      <p className="mt-2 text-sm font-body text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-body text-sm font-medium mb-2 block">
                      {t.form.email}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email', {
                        required: t.form.emailError,
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: t.form.emailError
                        }
                      })}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      className="rounded-none"
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm font-body text-destructive">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="subject" className="font-body text-sm font-medium mb-2 block">
                      {t.form.subject}
                    </Label>
                    <Input
                      id="subject"
                      type="text"
                      {...register('subject', { required: t.form.subjectError })}
                      aria-invalid={errors.subject ? 'true' : 'false'}
                      className="rounded-none"
                    />
                    {errors.subject && (
                      <p className="mt-2 text-sm font-body text-destructive">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message" className="font-body text-sm font-medium mb-2 block">
                      {t.form.message}
                    </Label>
                    <Textarea
                      id="message"
                      rows={5}
                      {...register('message', {
                        required: t.form.messageError,
                        minLength: {
                          value: 20,
                          message: t.form.messageError
                        }
                      })}
                      aria-invalid={errors.message ? 'true' : 'false'}
                      className="rounded-none resize-none"
                    />
                    {errors.message && (
                      <p className="mt-2 text-sm font-body text-destructive">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-none font-body tracking-wide"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {t.form.submit}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
