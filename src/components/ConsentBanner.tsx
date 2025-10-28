import { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

declare global {
  interface Window {
    gtag?: (command: string, ...args: any[]) => void;
  }
}

const ConsentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Check if user has already made a consent choice
    const consentStatus = localStorage.getItem('cookie-consent');
    if (!consentStatus) {
      // Small delay for elegant appearance after page load
      setTimeout(() => setShowBanner(true), 1000);
    }
  }, []);

  const updateConsent = (analyticsConsent: 'granted' | 'denied', adConsent: 'granted' | 'denied') => {
    // Update Google Consent Mode
    if (window.gtag) {
      window.gtag('consent', 'update', {
        'analytics_storage': analyticsConsent,
        'ad_storage': adConsent,
        'ad_user_data': adConsent,
        'ad_personalization': adConsent,
      });
    }
  };

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    updateConsent('granted', 'granted');
    closeBanner();
  };

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    updateConsent('denied', 'denied');
    closeBanner();
  };

  const closeBanner = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowBanner(false);
      setIsClosing(false);
    }, 400);
  };

  if (!showBanner) return null;

  return (
    <div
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
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  Gestion des cookies
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                  Nous utilisons des cookies pour analyser le trafic de notre site et améliorer votre expérience. 
                  En cliquant sur "Accepter", vous consentez à l'utilisation de tous les cookies. 
                  Vous pouvez également choisir de les refuser.{' '}
                  <a 
                    href="#contact" 
                    className="underline hover:text-foreground transition-colors"
                  >
                    En savoir plus
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <Button
                onClick={handleReject}
                variant="outline"
                className="flex-1 lg:flex-none border-foreground text-foreground hover:bg-secondary"
              >
                Refuser
              </Button>
              <Button
                onClick={handleAccept}
                className="flex-1 lg:flex-none bg-foreground text-background hover:bg-grey-800"
              >
                Accepter tout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;