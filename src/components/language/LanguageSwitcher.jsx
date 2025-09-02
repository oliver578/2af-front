import { useTranslation } from "react-i18next";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";

function LanguageSwitcher() {
  const { i18n, t } = useTranslation(); // Utilisez useTranslation
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  // Gestion du clic à l'extérieur pour fermer le menu
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    // Récupérer la langue sauvegardée
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
      // Aussi changer la langue dans Next.js si elle est différente
      if (savedLanguage !== router.locale) {
        router.push(router.pathname, router.asPath, { locale: savedLanguage });
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [i18n, router]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('preferredLanguage', lang);
    router.push(router.pathname, router.asPath, { locale: lang });
    setIsOpen(false);
  };

  return (
    <div className="language-select" ref={dropdownRef}>
      <div className="current-language" onClick={toggleDropdown}>
        <img
          src={i18n.language === 'fr' ? "/assets/images/icon/flag-french.svg" : "/assets/images/icon/flag-eng.svg"}
          alt="Current language"
        />
        <span> {t("languageSwitcher.languages")}</span>
      </div>

      {isOpen && (
        <ul className="topbar-sublist">
          <li onClick={() => changeLanguage('fr')}>
            <img
              src="/assets/images/icon/flag-french.svg"
              alt="French flag"
            />
            <span> {t("languageSwitcher.french")}</span>
          </li>
          <li onClick={() => changeLanguage('en')}>
            <img
              src="/assets/images/icon/flag-eng.svg"
              alt="English flag"
            />
            <span> {t("languageSwitcher.english")}</span>
          </li>
        </ul>
      )}
    </div>
  );
}

export default LanguageSwitcher;