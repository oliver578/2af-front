import { useEffect } from "react";
import "../styles/main.css";
import "../utils/i18n";
import { AuthProvider } from "../auth/AuthContext.js";
import { I18nextProvider } from "react-i18next";
import i18n from "../utils/i18n";
import { useRouter } from "next/router";
import CookieBanner from "../components/banner/CookieBanner .jsx";

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  
  // Synchroniser la langue de Next.js avec react-i18next
  useEffect(() => {
    if (router.locale && router.locale !== i18n.language) {
      i18n.changeLanguage(router.locale);
    }
  }, [router.locale]);
  
  useEffect(() => {
    import("../../public/assets/js/bootstrap.bundle.min.js");
  }, []);
  
  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        <Component {...pageProps} />
        <CookieBanner />
      </AuthProvider>
    </I18nextProvider>
  );
}