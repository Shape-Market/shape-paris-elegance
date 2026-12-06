import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { detectLanguage, htmlLang, isLanguage } from "@/lib/i18n";
import { legalNotice, legalUi, privacyPolicy } from "@/lib/legalContent";
import Footer from "@/components/Footer";
import ConsentBanner from "@/components/ConsentBanner";
import logo from "@/assets/logo-update.svg";

const LegalPage = ({ kind }: { kind: "legal" | "privacy" }) => {
  const { lang } = useParams();
  const valid = isLanguage(lang);
  const doc = valid ? (kind === "legal" ? legalNotice : privacyPolicy)[lang] : null;

  useEffect(() => {
    if (!valid || !doc) return;
    document.documentElement.lang = htmlLang(lang);
    document.title = `${doc.title} | Shape Market`;
    window.scrollTo(0, 0);
  }, [valid, lang, doc]);

  if (!valid || !doc) return <Navigate to={`/${detectLanguage()}/${kind}/`} replace />;
  const ui = legalUi[lang];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <Link to={`/${lang}/`} className="flex items-center gap-2 md:gap-3" aria-label="Shape Market">
            <img src={logo} alt="Shape Market" className="h-14 sm:h-[4.5rem] md:h-20 w-auto" />
          </Link>
          <Link to={`/${lang}/`} className="text-sm font-body font-light tracking-wide hover:text-grey-600 transition-colors">
            {ui.back}
          </Link>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 lg:px-12 py-16 md:py-24">
        <article className="max-w-3xl">
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4">{doc.title}</h1>
          <p className="font-body text-sm text-muted-foreground mb-12">{doc.updated}</p>
          {doc.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="font-display text-xl md:text-2xl font-semibold mb-4">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="font-body text-base text-muted-foreground font-light leading-relaxed mb-3">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>

      <Footer currentLang={lang} />
      <ConsentBanner currentLang={lang} />
    </div>
  );
};

export default LegalPage;
