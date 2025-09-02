'use client';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = Cookies.get('cookie_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    Cookies.set('cookie_consent', 'true', { expires: 365 });
    setShowBanner(false);
  };

  const refuseCookies = () => {
    Cookies.set('cookie_consent', 'false', { expires: 365 });
    setShowBanner(false);
  };

  const closeBanner = () => {
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      className="position-fixed bottom-0 end-0 bg-white text-dark p-3 rounded shadow-lg z-3"
      style={{
        maxWidth: '400px',
        margin: '1rem',
        fontFamily: 'Arial, sans-serif',
        fontSize: '14px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
    <strong style={{ fontSize: '16px', textAlign: 'center', width: '100%' }}>Gérer le consentement</strong>
    <button
        onClick={closeBanner}
        style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: 0,
            lineHeight: 1,
        }}
        aria-label="Fermer"
    >
        &times;
    </button>
      </div>
      <div style={{ marginBottom: '1rem', fontWeight: 'normal' }}>
        Nous utilisons des cookies pour améliorer votre expérience sur notre site, personnaliser le contenu et les annonces, et analyser notre trafic. En cliquant sur « Accepter », vous consentez à l'utilisation de tous les cookies. Vous pouvez modifier vos préférences à tout moment.
        <a href="/politique-de-cookies" target="_blank" rel="noopener noreferrer" style={{ color: '#0070f3', textDecoration: 'none' }}>
          En savoir plus
        </a>
      </div>
      <div className="d-flex gap-2 justify-content-end">
        <button className="btn btn-outline-secondary" onClick={refuseCookies}>
          Refuser
        </button>
        <button className="btn btn-primary" onClick={acceptCookies}>
          Accepter
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
