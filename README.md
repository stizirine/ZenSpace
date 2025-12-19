# ZenSpace 🏠✨

**Optimisez votre espace avec l'IA** - Application web moderne pour visualiser des propositions de réaménagement d'intérieur générées par intelligence artificielle.

## 📋 Table des matières

- [À propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Configuration](#configuration)
- [Développement](#développement)
- [Déploiement](#déploiement)

## 🎯 À propos

ZenSpace est une application Progressive Web App (PWA) qui permet aux utilisateurs de :
- Capturer une photo d'une pièce encombrée
- Visualiser instantanément des propositions de réaménagement générées par IA
- Obtenir un plan 2D architectural de l'espace
- Appliquer différents styles d'intérieur (Moderne, Scandinave, Industriel, Zen, Luxe)

## ✨ Fonctionnalités

### Frontend (PWA)
- 🌐 **Internationalisation** : Support multilingue (Français/Anglais)
- 📸 **Module Caméra Intelligent** : 
  - Vue plein écran immersive
  - Aide à la prise de vue avec niveau gyroscopique
  - Contrôle du flash
- 🖼️ **Import Galerie** : Traitement de photos existantes depuis la bibliothèque
- 🎨 **Interface de Résultat Hybride** :
  - Mode "Design" avec slider interactif Avant/Après
  - Mode "Plan 2D" avec vue combinée photo + plan
- 🎭 **Carrousel de Styles** : Application de différentes ambiances en temps réel
- 💾 **Sauvegarde** : Téléchargement des images générées

### Backend (API IA)
- 🤖 **Moteur IA** : Stable Diffusion XL (SDXL) via l'API Stability AI
- 🎨 **Pipeline de traitement** : Image-to-image avec prompts dynamiques
- 📐 **Génération de plans 2D** : Création automatique de plans architecturaux

## 🛠️ Technologies

### Frontend
- **Framework** : Next.js 16 (App Router)
- **Langage** : TypeScript
- **Styling** : Tailwind CSS 4
- **État global** : Zustand
- **Internationalisation** : next-intl
- **Composants UI** : Lucide React
- **PWA** : Service Workers (via Next.js)

### Backend
- **Framework** : FastAPI (Python)
- **Langage** : Python 3.12
- **API IA** : Stability AI (Stable Diffusion XL)
- **Serveur** : Uvicorn

### Infrastructure
- **Conteneurisation** : Docker & Docker Compose
- **Architecture** : Monorepo

## 📦 Prérequis

- **Docker** et **Docker Compose** (recommandé)
- Ou :
  - **Node.js** >= 20.9.0
  - **Python** 3.12
  - **npm** ou **yarn**

## 🚀 Installation

### Option 1 : Docker (Recommandé)

```bash
# Cloner le dépôt
git clone <URL_DU_DEPOT>
cd ZenSpace

# Copier et configurer les variables d'environnement
cp backend/.env.example backend/.env
# Éditer backend/.env et ajouter votre clé API Stability AI

# Lancer les services
docker compose up --build
```

L'application sera accessible sur :
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8000
- **Documentation API** : http://localhost:8000/docs

### Option 2 : Installation manuelle

#### Backend

```bash
cd backend
python3.12 -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate
pip install -r requirements.txt

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env et ajouter votre clé API Stability AI

# Lancer le serveur
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend

```bash
cd frontend
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur http://localhost:3000

## 📖 Utilisation

1. **Accéder à l'application** : Ouvrez http://localhost:3000 dans votre navigateur
2. **Choisir un point d'entrée** :
   - **Caméra** : Prendre une photo directement
   - **Galerie** : Sélectionner une photo existante
3. **Attendre le traitement** : L'IA génère la proposition de réaménagement
4. **Explorer les résultats** :
   - Utiliser le slider pour comparer avant/après
   - Basculer vers le mode "Plan 2D" pour voir le plan architectural
   - Changer de style d'intérieur avec les tags en bas
5. **Télécharger** : Sauvegarder les images générées

## 📁 Structure du projet

```
ZenSpace/
├── backend/                 # API FastAPI
│   ├── app/
│   │   ├── main.py         # Point d'entrée FastAPI
│   │   ├── services.py      # Logique métier (appels API IA)
│   │   ├── styles.py        # Définitions des styles d'intérieur
│   │   └── utils.py         # Utilitaires
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env                 # Variables d'environnement
│
├── frontend/                # Application Next.js
│   ├── app/
│   │   ├── [locale]/       # Routes internationalisées
│   │   └── globals.css     # Styles globaux + thème
│   ├── components/          # Composants React
│   │   ├── LandingPage.tsx
│   │   ├── CameraView.tsx
│   │   ├── ResultView.tsx
│   │   ├── CompareSlider.tsx
│   │   └── ...
│   ├── i18n/                # Configuration i18n
│   ├── messages/            # Traductions (fr.json, en.json)
│   ├── store/               # État global (Zustand)
│   ├── services/            # Services API
│   ├── theme/               # Système de thème
│   └── Dockerfile
│
├── docker-compose.yml       # Configuration Docker Compose
└── README.md
```

## ⚙️ Configuration

### Variables d'environnement Backend

Créer un fichier `backend/.env` :

```env
STABILITY_API_KEY=votre_cle_api_stability_ai
STABILITY_API_URL=https://api.stability.ai
```

### Variables d'environnement Frontend

Le frontend utilise les variables d'environnement Next.js. Configurer dans `frontend/.env.local` si nécessaire :

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🔧 Développement

### Backend

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm run dev
```

### Linting

```bash
# Frontend
cd frontend
npm run lint

# Backend (si configuré)
cd backend
flake8 app/
```

## 🎨 Styles d'intérieur disponibles

- **Moderne** : Design contemporain et épuré
- **Scandinave** : Minimalisme nordique
- **Industriel** : Esthétique urbaine et brute
- **Zen** : Harmonie et sérénité
- **Luxe** : Élégance et raffinement

## 🌍 Internationalisation

L'application supporte actuellement :
- 🇫🇷 **Français** (par défaut)
- 🇬🇧 **Anglais**

Pour ajouter une nouvelle langue :
1. Ajouter la locale dans `frontend/i18n/routing.ts`
2. Créer `frontend/messages/{locale}.json`
3. Ajouter les traductions

## 🐳 Déploiement

### Production avec Docker

```bash
docker compose -f docker-compose.yml up -d --build
```

### Variables d'environnement en production

Assurez-vous de configurer :
- `STABILITY_API_KEY` dans `backend/.env`
- Variables d'environnement Next.js si nécessaire

## 📝 API Endpoints

### POST `/optimize`
Génère une proposition de réaménagement avec un style spécifique.

**Paramètres** :
- `file` : Image (multipart/form-data)
- `style` : Style d'intérieur (modern, scandinavian, industrial, zen, luxury)

**Réponse** : Image base64 encodée

### POST `/plan`
Génère un plan 2D architectural.

**Paramètres** :
- `file` : Image (multipart/form-data)

**Réponse** : Plan 2D base64 encodé

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence [MIT](LICENSE).

## 👤 Auteur

**ZenSpace Team**

## 🙏 Remerciements

- [Stability AI](https://stability.ai/) pour l'API Stable Diffusion
- [Next.js](https://nextjs.org/) pour le framework React
- [FastAPI](https://fastapi.tiangolo.com/) pour le framework Python
- [Tailwind CSS](https://tailwindcss.com/) pour le système de design

---

**Fait avec ❤️ pour optimiser vos espaces**

