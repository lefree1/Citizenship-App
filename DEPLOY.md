# 🚀 Guide de Déploiement Vercel - Citizenship App

## Déploiement Rapide (5 minutes)

### Option 1 : Via l'interface web Vercel (Recommandé)

1. **Préparez votre code Git**
   ```bash
   # Si pas encore fait
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push
   ```

2. **Allez sur Vercel**
   - Visitez : https://vercel.com/new
   - Connectez-vous avec GitHub/GitLab/Bitbucket
   - Cliquez sur **"Import Project"**
   - Sélectionnez votre dépôt `Citizenship-App`

3. **Configuration automatique**
   - Vercel détectera automatiquement Next.js
   - Le nom du projet sera généré automatiquement
   - Cliquez sur **"Deploy"**

4. **Attendez le déploiement**
   - Vercel construira votre application
   - Vous recevrez une URL : `https://citizenship-app-xxxxx.vercel.app`
   - Le déploiement prend généralement 2-3 minutes

5. **Configurer le domaine personnalisé**
   - Dans votre projet Vercel, allez dans **Settings** > **Domains**
   - Ajoutez : `citizenshipapp.vercel.app`
   - Vercel configurera automatiquement le DNS

### Option 2 : Via CLI Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer (première fois)
vercel

# Déployer en production
vercel --prod
```

## ✅ Checklist avant déploiement

- [ ] Code commité et poussé sur Git
- [ ] `package.json` contient les scripts nécessaires (`build`, `start`)
- [ ] `next.config.mjs` est configuré
- [ ] `vercel.json` est présent (créé automatiquement si besoin)
- [ ] Variables d'environnement identifiées (si nécessaire)

## 🔧 Configuration des variables d'environnement

Si votre application nécessite des variables d'environnement :

1. Dans Vercel, allez dans **Settings** > **Environment Variables**
2. Ajoutez chaque variable :
   - **Name** : Le nom de la variable (ex: `NEXT_PUBLIC_API_URL`)
   - **Value** : La valeur
   - **Environments** : Cochez Production, Preview, Development selon vos besoins
3. Redéployez après avoir ajouté les variables

## 📝 Notes importantes

- **Build automatique** : Vercel reconstruit automatiquement à chaque push sur la branche principale
- **Preview deployments** : Chaque pull request génère une URL de prévisualisation
- **HTTPS** : Toutes les URLs Vercel utilisent HTTPS automatiquement
- **Performance** : Vercel optimise automatiquement les images et les assets

## 🐛 Résolution de problèmes

### Erreur de build

Si le build échoue sur Vercel :
1. Vérifiez les logs de build dans l'onglet **Deployments**
2. Assurez-vous que toutes les dépendances sont dans `package.json`
3. Vérifiez que `next.config.mjs` est correct

### Erreur de police Google Fonts

Si vous voyez une erreur liée à `next/font` :
- C'est généralement un problème temporaire
- Vercel a une meilleure connexion que votre machine locale
- Si le problème persiste, contactez le support Vercel

### Variables d'environnement manquantes

Si l'application fonctionne localement mais pas sur Vercel :
- Vérifiez que toutes les variables d'environnement sont configurées dans Vercel
- Les variables doivent être préfixées par `NEXT_PUBLIC_` pour être accessibles côté client

## 🔗 Liens utiles

- **Dashboard Vercel** : https://vercel.com/dashboard
- **Documentation Vercel** : https://vercel.com/docs
- **Support Vercel** : https://vercel.com/support

## 📞 Support

En cas de problème :
1. Consultez les logs de déploiement dans Vercel
2. Vérifiez la documentation Vercel
3. Contactez le support Vercel si nécessaire

---

**Une fois déployé, votre application sera accessible sur :**
- URL automatique : `https://citizenship-app-[hash].vercel.app`
- Domaine personnalisé : `https://citizenshipapp.vercel.app` (après configuration)

