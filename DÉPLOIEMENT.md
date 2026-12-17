# Déploiement du site Nõor Tech

## Hébergeur recommandé (le moins cher en 2026)

Selon les comparatifs de fin 2026, pour un site vitrine statique comme Nõor Tech, l'option la moins chère est :

| Hébergeur | Prix d'entrée | Paiement | Domaine | Idéal pour |
|-----------|--------------|----------|---------|------------|
| **IONOS** | ~1,00 €/mois (12 € l'an) | Carte bancaire | .com offert 1re année | Prix le plus bas, support 24/7 |
| **Hostinger** | ~2,99 €/mois | 48 mois à l'avance | .com offert 1re année | Meilleur rapport qualité/prix sur 4 ans |
| **dakar.dev** | 2 000 FCFA/mois | Wave, Orange Money, Free Money, Carte | .com 9 900 FCFA | Hébergement local Sénégal, paiement mobile money |
| **Systalink** | 825 FCFA/mois | Wave, Orange Money, Visa | .sn 19 787 FCFA | Datacenter à Dakar, latence très faible |

### Recommandation selon votre situation

- **Budget minimum absolu** : IONOS (~12 € la première année).
- **Meilleur sur le long terme (4 ans)** : Hostinger avec prépaiement 48 mois.
- **Au Sénégal sans carte bancaire** : dakar.dev (paiement Wave/Orange Money/Free Money) ou Systalink.
- **Ancrage local fort** : prendre un domaine .sn chez dakar.dev ou Systalink, plus un .com pour protéger la marque.

> ⚠️ Vérifiez toujours le **prix de renouvellement** avant de payer. Le prix promo ne s'applique souvent qu'à la première période.

## Étapes de déploiement

### 1. Acheter le nom de domaine
Choisissez un registraire (ex: IONOS, Hostinger, Gandi, ou dakar.dev pour le .sn).
- Exemple : `nor-tech.sn` ou `nor-tech.com`

### 2. Souscrire à l'hébergement
- Prenez un pack mutualisé d'entrée de gamme (site statique).
- Aucun besoin de base de données ni de WordPress pour ce site.

### 3. Déposer les fichiers
Décompressez le ZIP `noortech-projet-ameliore.zip` et envoyez TOUS les fichiers (y compris `server.js`, `package.json`, `assets/`) sur l'hébergement via FTP ou le gestionnaire de fichiers de l'hébergeur.

### 4. Lancer le serveur
Sur l'hébergement, lancer :
```bash
npm start
# ou
node server.js
```

Le site écoute sur le port défini par la variable d'environnement `PORT` (défaut 3000). Configurez l'hébergeur pour rediriger le port 80/443 vers ce port.

### 5. Configurer le domaine
Dans l'interface DNS de votre registraire, pointez votre domaine vers l'adresse IP de l'hébergement (enregistrement A) ou utilisez les serveurs de noms fournis par l'hébergeur.

### 6. HTTPS (SSL)
Tous les hébergeurs cités incluent un certificat SSL gratuit (Let's Encrypt). Activez-le dans le panneau de contrôle.

## Option gratuite : Vercel (recommandé)

Le site est un site statique : il fonctionne sur Vercel sans serveur Node.
L'assistant reste utilisable en mode **« réponses guidées »** côté navigateur ;
seul le LLM (qui nécessite `server.js` et une clé API) est désactivé.

- **Site en production (URL principale)** : https://noortech-tech.vercel.app
- **Autres adresses actives** : https://noor-tech.vercel.app et https://noortech-site.vercel.app
- **Attention** : https://noortech.vercel.app appartient à un autre projet (impossible à récupérer).
- **Dépôt GitHub** : https://github.com/Mamadou-MB/noortech-site
- **Build** : `node build.js` (génère `dist/`)
- **Dossier publié** : `dist/`
- **Configuration** : `vercel.json` (build, dossier publié, en-têtes de sécurité, cache)
- **Pas de badge** ajouté par Vercel sur le plan gratuit.
- **Ancienne URL Netlify** : https://noortech-site.netlify.app redirige en 301 vers https://noortech-site.vercel.app (règle _redirects déployée sur Netlify), pour que les anciens QR codes continuent d'ouvrir le site Vercel.

### Déploiement continu via GitHub

1. Sur Vercel : **Add New → Project → Import Git Repository**.
2. Choisir le dépôt `noortech-site`.
3. Framework Preset : **Other** — Build Command : `node build.js` — Output Directory : `dist`.
4. Déployer : chaque `git push` sur `main` republie automatiquement le site.

### Déploiement manuel par CLI

```bash
npm run build
npx vercel --prod
```

Le site statique n'expose pas `/api/chat` ni `/api/health` : leur absence est
tolérée, l'assistant bascule automatiquement en mode « réponses guidées ».
Pour un assistant LLM en production, voir la section « Hébergement Node ».

## Hébergement Node (LLM actif)

Pour activer l'assistant LLM, hébergez l'application Node complète
(`server.js`) sur un service compatible, par exemple Render, Railway ou un VPS,
puis configurez les variables d'environnement décrites dans `.env.example`
(`LLM_PROVIDER`, `LLM_API_KEY`, `LLM_MODEL`).

## Coût estimé première année (Sénégal)

| Poste | Prix bas | Prix moyen |
|-------|----------|------------|
| Domaine .com | 6 000 FCFA | 12 000 FCFA |
| Domaine .sn | 18 000 FCFA | 25 000 FCFA |
| Hébergement mutualisé | 15 000 FCFA | 60 000 FCFA |
| **Total** | **21 000 FCFA** | **87 000 FCFA** |
