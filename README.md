# Site Komafavy

Répertoire complet des vidéos musicales de la chaîne YouTube [@komafavy](https://www.youtube.com/@komafavy).

## Fonctionnalités

- 📺 Liste complète de toutes les vidéos musicales
- 🔍 Recherche par titre en temps réel
- 🌙 Interface sombre et épurée
- 🔄 Mises à jour automatiques quotidiennes

## Déploiement

Le site est automatiquement mis à jour chaque jour via GitHub Actions pour refléter les nouvelles vidéos publiées par @komafavy.

### Build et développement local

```bash
# Installation
npm install

# Développement (serveur local)
npm start

# Build production
npm run build
```

### Déploiement sur Netlify

Le site est déployé sur [Netlify](https://komafavy.netlify.app/) et se met à jour automatiquement à chaque push sur GitHub.

## Structure

```
├── index.html           # Page principale
├── css/style.css        # Styles (thème sombre)
├── js/app.js            # Logique JavaScript (recherche, affichage)
├── fetchVideos.js       # Script pour récupérer les vidéos via l'API YouTube
├── videos.json          # Données des vidéos (généré automatiquement)
└── webpack.*.js         # Configuration Webpack
```

## Technos

- Webpack (bundler)
- API YouTube Data v3
- HTML5 + CSS3 + Vanilla JS
- GitHub Actions (automatisation)
- Netlify (hébergement)
