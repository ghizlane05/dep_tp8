# FullStack App – TP8

Application full-stack React + Express + MongoDB Atlas avec authentification JWT.

## Structure du projet

```
fullstack-app/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── users.js
│   ├── models/
│   │   └── User.js
│   ├── middleware/
│   │   └── auth.js
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   └── Profile.js
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   └── services/
│   │       └── api.js
│   └── package.json
└── README.md
```

## Installation

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
npm run build
```

## Variables d'environnement

Créer un fichier `.env` dans `backend/` :

```
PORT=5000
MONGO_URI=votre_uri_mongodb_atlas
JWT_SECRET=votre_secret_jwt
```

## Lancer en local

```bash
cd backend
node server.js
```

Accéder à : http://localhost:5000

## Déploiement sur Render

- **Build command** : `cd backend && npm install && cd ../frontend && npm install && npm run build`
- **Start command** : `node backend/server.js`
- **Variables d'environnement** : MONGO_URI, JWT_SECRET, PORT

## Routes API

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion |
| GET | /api/users | Liste des utilisateurs |
| GET | /api/users/:id | Un utilisateur |
| PUT | /api/users/:id | Modifier un utilisateur |
| DELETE | /api/users/:id | Supprimer un utilisateur |
