# cl

Réseau social minimaliste : comptes, publications, j'aime, commentaires en temps réel. HTML/CSS/JS + Firebase, sans étape de build.

## Configuration Firebase (console, projet lumin-347f2)
1. Authentication > Méthode de connexion : activer **E-mail/Mot de passe** et **Google**.
2. Firestore Database : créer la base, puis coller `firestore.rules` dans l'onglet Règles et publier.
3. Authentication > Paramètres > Domaines autorisés : ajouter votre domaine `xxx.vercel.app`.

## Déploiement
```
git init && git add . && git commit -m "cl"
git remote add origin <url-github> && git push -u origin main
```
Sur vercel.com : New Project > importer le dépôt > Framework « Other » > Deploy (aucune commande de build).

## Test local
`npx serve .` puis ouvrir http://localhost:3000 (ajouter `localhost` aux domaines autorisés).
