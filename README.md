# Projet Three.js + Vite

Un projet de base utilisant Three.js avec Vite pour développer des applications 3D modernes.

## 🚀 Fonctionnalités

- ✅ Three.js configuré et prêt à l'emploi
- ✅ Vite pour un développement ultra-rapide
- ✅ Cube 3D rotatif en exemple
- ✅ Gestion du redimensionnement automatique
- ✅ Code ES6+ moderne

## 📋 Prérequis

- Node.js version 20.19+ ou 22.12+ (actuellement version 21.1.0 détectée)

## 🔧 Installation

### 1. Mettre à jour Node.js

Vous devez d'abord mettre à jour Node.js vers une version compatible :

```bash
# Avec nvm (recommandé)
nvm install 22
nvm use 22

# Ou télécharger depuis https://nodejs.org
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Le projet sera accessible sur `http://localhost:5173`

## 📁 Structure du projet

```
├── index.html          # Point d'entrée HTML
├── src/
│   ├── main.js        # Code Three.js principal
│   └── style.css      # Styles CSS minimalistes
├── package.json       # Configuration npm
└── vite.config.js     # Configuration Vite
```

## 🎯 Code Three.js inclus

Le fichier `src/main.js` contient :

- Configuration de base d'une scène Three.js
- Création d'un cube vert rotatif
- Gestion de la caméra perspective
- Boucle d'animation avec `requestAnimationFrame`
- Redimensionnement automatique de la fenêtre

## 🛠️ Développement

- **Développement** : `npm run dev`
- **Build** : `npm run build`
- **Preview** : `npm run preview`

## 📚 Ressources

- [Documentation Three.js](https://threejs.org/docs/)
- [Documentation Vite](https://vitejs.dev/)
- [Exemples Three.js](https://threejs.org/examples/)

## 🚨 Résolution des problèmes

### Erreur de version Node.js

Si vous voyez l'erreur "crypto.hash is not a function", c'est que votre version de Node.js est incompatible. Mettez à jour vers Node.js 20.19+ ou 22.12+.

### Port déjà utilisé

Si le port 5173 est occupé, Vite choisira automatiquement un autre port disponible.