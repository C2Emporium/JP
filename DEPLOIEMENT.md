# Déploiement sur Firebase Hosting

## Prérequis

1. **Node.js** installé (v18+)
2. **Firebase CLI** installé globalement :
   ```bash
   npm install -g firebase-tools
   ```
3. Connexion à Firebase :
   ```bash
   firebase login
   ```

## Étapes de déploiement

### 1. Installer les dépendances

```bash
cd jp-site
npm install
```

### 2. Build du site (export statique)

```bash
npm run build
```

Cela génère le dossier `out/` contenant le site statique prêt à être déployé.

### 3. Déployer sur Firebase Hosting

```bash
firebase deploy
```

Ou en une seule commande :

```bash
npm run deploy
```

### 4. Vérifier le déploiement

Après le déploiement, Firebase affiche l’URL de ton site, par exemple :
`https://jpaction-20a49.web.app`

## Structure Firebase

- **Projet** : `jpaction-20a49`
- **Dossier public** : `out` (généré par `next build`)
- **Analytics** : configuré via la config Firebase dans `src/lib/firebase.ts`

## En cas d’erreur

- Si le build échoue : vérifier que toutes les images dans `public/` existent (logo, hero, etc.)
- Si `firebase deploy` échoue : vérifier que tu es connecté avec `firebase login` et que le projet `jpaction-20a49` est bien configuré dans `.firebaserc`
