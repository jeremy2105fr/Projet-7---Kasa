# Kasa

Kasa est un site de location de logements. Il affiche les annonces depuis une API et permet d'ouvrir la fiche d'un logement.

## Ce qu'on peut faire

- Parcourir les logements sur la page d'accueil.
- Ouvrir la fiche d'un logement et faire défiler ses photos.
- Afficher ou masquer la description et les équipements.
- Consulter la page « À propos ».

## Démarrer le projet

Il faut installer [Node.js](https://nodejs.org/) et Docker.

### 1. Démarrer l'API

Depuis le dossier principal du projet, ouvrez un terminal et lancez :

```bash
cd kasa_API
docker compose up -d
```

L'API fournit les annonces à l'adresse `http://localhost:8080/api/properties`.

### 2. Démarrer le site

Ouvrez un deuxième terminal, depuis le dossier principal du projet, puis lancez :

```bash
cd kasa
npm install
npm run dev
```

Ouvrez ensuite l'adresse indiquée par Vite dans le terminal, généralement `http://localhost:5173`.

La commande `npm install` est à exécuter la première fois, ou après une modification des dépendances.

Pour arrêter le site, faites `Ctrl + C` dans son terminal. Pour arrêter l'API, revenez dans le dossier `kasa_API` et lancez :

```bash
docker compose down
```
