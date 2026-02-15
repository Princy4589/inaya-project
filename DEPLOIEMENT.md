# Déployer Inaya Design en ligne (gratuit)

Ce guide permet de mettre le site en ligne pour que n’importe qui puisse le tester avec un lien, sans compte GitHub.

Tu auras :
- **Un lien pour le site** (ex. : `https://inaya-design.vercel.app`) → à partager à tout le monde.
- **Le formulaire de contact** qui enverra bien les mails (backend hébergé sur Render).

---

## Étape 1 : Mettre le code sur GitHub

1. Va sur [github.com](https://github.com), connecte-toi, puis clique sur **"New"** (nouveau dépôt).
2. Donne un nom au dépôt, par ex. **`inaya-design`**. Ne coche pas "Add a README". Clique sur **Create repository**.
3. Sur ton PC, ouvre un terminal dans le dossier du projet (`e:\projets\inaya-project`) et exécute :

```bash
git init
git add .
git commit -m "Premier envoi - site Inaya Design"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO-GITHUB/inaya-design.git
git push -u origin main
```

Remplace **TON-PSEUDO-GITHUB** par ton vrai pseudo GitHub. Si on te demande un mot de passe, utilise un **Personal Access Token** (GitHub → Settings → Developer settings → Personal access tokens).

---

## Étape 2 : Héberger le backend (formulaire de contact) sur Render

1. Va sur [render.com](https://render.com) et crée un compte (gratuit, avec ton email ou GitHub).
2. Dans le tableau de bord : **New** → **Web Service**.
3. Connecte ton compte **GitHub** si ce n’est pas déjà fait, puis choisis le dépôt **inaya-design**.
4. Renseigne :
   - **Name** : `inaya-design-api` (ou un autre nom).
   - **Region** : la plus proche de toi (ex. Frankfurt).
   - **Branch** : `main`.
   - **Root Directory** : laisse vide.
   - **Runtime** : `Node`.
   - **Build Command** : `npm install`.
   - **Start Command** : `node server/server.js`.
5. Clique sur **Create Web Service**. Render va construire et démarrer ton backend.
6. Une fois le déploiement terminé, tu obtiendras une URL du type :  
   **`https://inaya-design-api.onrender.com`**  
   → **Copie cette URL** : tu en auras besoin à l’étape suivante.

---

## Étape 3 : Héberger le site (front) sur Vercel

1. Va sur [vercel.com](https://vercel.com) et crée un compte (gratuit, avec GitHub).
2. Clique sur **Add New** → **Project**.
3. Importe le dépôt **inaya-design** depuis GitHub.
4. Renseigne :
   - **Framework Preset** : Create React App (souvent détecté automatiquement).
   - **Root Directory** : laisse vide.
   - **Build Command** : `npm run build`.
   - **Output Directory** : `build`.
5. Avant de déployer : ouvre **Environment Variables** et ajoute :
   - **Name** : `REACT_APP_API_URL`
   - **Value** : l’URL de ton backend Render (ex. `https://inaya-design-api.onrender.com`) **sans** slash à la fin.
6. Clique sur **Deploy**. À la fin, Vercel te donnera un lien du type :  
   **`https://inaya-design-xxx.vercel.app`**  
   → C’est **le lien à partager** pour que tout le monde teste le site.

---

## Résumé des liens

| Rôle | Où | Lien type |
|------|-----|------------|
| Site public (à partager) | Vercel | `https://ton-projet.vercel.app` |
| Backend (mails) | Render | `https://ton-projet.onrender.com` |

Les visiteurs n’ont besoin d’aucun compte : ils ouvrent simplement le lien Vercel dans leur navigateur.

---

## Note sur le plan gratuit Render

Sur le plan gratuit, le backend Render “s’endort” après environ 15 min sans visite. La première requête après ça peut prendre 30–60 secondes (réveil). Ensuite tout redevient normal. C’est une limite du gratuit, pas un bug.
