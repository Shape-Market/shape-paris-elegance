import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language } from '@/lib/i18n';

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
  }
}

const STORAGE_KEY = 'cookie-consent';
/** Dispatched by the footer "Manage cookies" link to show the banner again. */
export const OPEN_CONSENT_EVENT = 'shapemarket:open-consent';

const translations: Record<Language, { title: string; text: string; more: string; reject: string; accept: string }> = {
  fr: {
    title: 'Gestion des cookies',
    text: "Avec votre accord, nous utilisons des cookies de mesure d'audience (Google Analytics) pour comprendre la fréquentation du site. Aucun cookie publicitaire n'est utilisé. Vous pouvez accepter ou refuser, et changer d'avis à tout moment.",
    more: 'En savoir plus',
    reject: 'Refuser',
    accept: 'Accepter',
  },
  en: {
    title: 'Cookie settings',
    text: 'With your consent, we use audience measurement cookies (Google Analytics) to understand how the site is used. No advertising cookies are used. You can accept or refuse, and change your mind at any time.',
    more: 'Learn more',
    reject: 'Refuse',
    accept: 'Accept',
  },
  es: {
    title: 'Gestión de cookies',
    text: 'Con su consentimiento, utilizamos cookies de medición de audiencia (Google Analytics) para conocer el uso del sitio. No se utilizan cookies publicitarias. Puede aceptarlas o rechazarlas y cambiar de opinión en cualquier momento.',
    more: 'Más información',
    reject: 'Rechazar',
    accept: 'Aceptar',
  },
  pt: {
    title: 'Gestão de cookies',
    text: 'Com o seu consentimento, usamos cookies de medição de audiência (Google Analytics) para entender o uso do site. Não usamos cookies de publicidade. Você pode aceitar ou recusar e mudar de ideia a qualquer momento.',
    more: 'Saiba mais',
    reject: 'Recusar',
    accept: 'Aceitar',
  },
  zh: {
    title: 'Cookie 设置',
    text: '在您同意的情况下，我们使用访问统计 Cookie（Google Analytics）了解网站的使用情况。我们不使用任何广告 Cookie。您可以接受或拒绝，并可随时更改选择。',
    more: '了解更多',
    reject: '拒绝',
    accept: '接受',
  },
};

const readConsent = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const ConsentBanner = ({ currentLang }: { currentLang: Language }) => {
  const [showBanner, setShowBanner] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const t = translations[currentLang];

  useEffect(() => {
    // Re-apply a previous "accept" on each visit (consent defaults to denied in index.html).
    if (readConsent() === 'accepted') updateConsent('granted');
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!readConsent()) timer = setTimeout(() => setShowBanner(true), 1000);
    const reopen = () => setShowBanner(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
    };
  }, []);

  // Analytics only: advertising storage always stays denied (no advertising on this site).
  const updateConsent = (analytics: 'granted' | 'denied') => {
    window.gtag?.('consent', 'update', {
      analytics_storage: analytics,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  };

  const choose = (value: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage unavailable */
    }
    updateConsent(value === 'accepted' ? 'granted' : 'denied');
    setIsClosing(true);
    setTimeout(() => {
      setShowBanner(false);
      setIsClosing(false);
    }, 400);
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500 ease-out ${
        isClosing ? 'translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="bg-background border-t border-border shadow-2xl">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4 flex-1">
              <div className="hidden sm:block mt-1">
                <Cookie className="w-6 h-6 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">{t.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                  {t.text}{' '}
                  <Link to={`/${currentLang}/privacy`} className="underline hover:text-foreground transition-colors">
                    {t.more}
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <Button
                onClick={() => choose('rejected')}
                variant="outline"
                className="flex-1 lg:flex-none border-foreground text-foreground hover:bg-secondary"
              >
                {t.reject}
              </Button>
              <Button
                onClick={() => choose('accepted')}
                className="flex-1 lg:flex-none bg-foreground text-background hover:bg-grey-800"
              >
                {t.accept}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;
