# Étape 1 : Construction de l'application
FROM node:21 AS build

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de ton projet dans le conteneur
COPY . .

# Installer les dépendances
RUN npm install

# Construire l'application
RUN npm run build

# Étape 2 : Configuration de l'exécution
FROM node:21

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers nécessaires depuis l'étape de construction
COPY --from=build /app ./

# Installer les dépendances de production
RUN npm install --only=production

# Exposer le port 3000 pour l'application Next.js
EXPOSE 3000

# Démarrer l'application Next.js en mode SSR
CMD ["npm", "start"]
