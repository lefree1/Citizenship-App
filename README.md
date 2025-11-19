# Citizenship App

Une application mobile-first pour l'engagement civique à travers des expériences AR gamifiées.

## 🚀 Déploiement sur Vercel

### Prérequis

1. Un compte Vercel (gratuit) : [https://vercel.com](https://vercel.com)
2. Un compte GitHub/GitLab/Bitbucket (pour connecter votre dépôt)
3. Node.js 18+ installé localement (pour tester le build)

### Méthode 1 : Déploiement via l'interface Vercel (Recommandé)

1. **Préparer votre dépôt Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <votre-repo-url>
   git push -u origin main
   ```

2. **Connecter votre projet à Vercel**
   - Allez sur [https://vercel.com/new](https://vercel.com/new)
   - Connectez votre compte GitHub/GitLab/Bitbucket
   - Importez votre dépôt `Citizenship-App`
   - Vercel détectera automatiquement que c'est un projet Next.js

3. **Configurer le projet**
   - **Project Name**: `citizenship-app` (ou le nom que vous préférez)
   - **Framework Preset**: Next.js (détecté automatiquement)
   - **Root Directory**: `./` (racine du projet)
   - **Build Command**: `npm run build` (par défaut)
   - **Output Directory**: `.next` (par défaut)
   - **Install Command**: `npm install` (par défaut)

4. **Configurer les variables d'environnement**
   - Dans les paramètres du projet Vercel, allez dans **Settings** > **Environment Variables**
   - Ajoutez les variables nécessaires (voir `.env.example`)
   - Pour chaque variable, sélectionnez les environnements (Production, Preview, Development)

5. **Déployer**
   - Cliquez sur **Deploy**
   - Vercel construira et déploiera votre application
   - Une fois terminé, vous recevrez une URL : `https://citizenship-app.vercel.app`
   - Pour utiliser `citizenshipapp.vercel.app`, vous devrez configurer un domaine personnalisé

### Méthode 2 : Déploiement via CLI Vercel

1. **Installer Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Se connecter à Vercel**
   ```bash
   vercel login
   ```

3. **Déployer**
   ```bash
   vercel
   ```
   - Suivez les instructions interactives
   - Pour la production : `vercel --prod`

4. **Configurer les variables d'environnement**
   ```bash
   vercel env add NODE_ENV production
   # Répétez pour chaque variable d'environnement
   ```

### Configuration du domaine personnalisé

Pour utiliser `citizenshipapp.vercel.app` :

1. Allez dans **Settings** > **Domains** de votre projet Vercel
2. Ajoutez le domaine : `citizenshipapp.vercel.app`
3. Vercel configurera automatiquement le DNS

### Variables d'environnement importantes

Créez un fichier `.env.local` localement (non commité) et configurez les mêmes variables dans Vercel :

- `NODE_ENV`: `production` (pour Vercel)
- Toutes les autres variables selon vos besoins (voir `.env.example`)

### Commandes utiles

```bash
# Développement local
npm run dev

# Build de production
npm run build

# Tester le build localement
npm run start

# Déployer sur Vercel (via CLI)
vercel

# Déployer en production (via CLI)
vercel --prod
```

### Structure du projet

- `/app` - Pages Next.js (App Router)
- `/components` - Composants React réutilisables
- `/src` - Code source React Native (pour mobile)
- `/public` - Assets statiques
- `/lib` - Utilitaires et helpers

### Notes importantes

- Vercel détecte automatiquement Next.js et configure le build
- Les images sont configurées pour fonctionner avec Vercel
- Le projet utilise React Native Web pour la compatibilité web
- Les erreurs TypeScript et ESLint sont ignorées pendant le build (voir `next.config.mjs`)

### Support

Pour plus d'informations sur Vercel :
- Documentation : [https://vercel.com/docs](https://vercel.com/docs)
- Support : [https://vercel.com/support](https://vercel.com/support)

## 📱 Développement

### Installation

```bash
npm install
```

### Lancer en développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 🛠️ Technologies

- **Framework**: Next.js 15
- **UI**: React, Tailwind CSS, Radix UI
- **Mobile**: React Native, Expo
- **AR**: OpenCV, AR.js
- **State Management**: React Context API
- **Styling**: Tailwind CSS

## 📄 Licence

Propriétaire - Tous droits réservés

