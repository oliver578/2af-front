const nextConfig = {
  output: 'standalone',// Permet d'exporter un site statique
  distDir: "out", // (Optionnel) Définit le dossier de sortie
  trailingSlash: true, // (Optionnel) Ajoute un "/" à la fin des URLs (utile pour certaines configurations)
  images: {
    unoptimized: true, 
  },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',   
    localeDetection: true 
  }
};

module.exports = nextConfig;