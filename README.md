# Sigi — Gestion de vente

Application de bureau pour la gestion de vente, du crédit client, des annulations/remboursements et des opérations Mobile Money (recharge, dépôt, retrait). Fonctionne hors-ligne, les données sont sauvegardées directement sur le PC.

## Comment obtenir l'installateur Windows (.exe)

Tu n'as **rien à installer sur ton ordinateur**. Tout se passe sur le site GitHub (gratuit), qui va fabriquer le fichier `.exe` pour toi automatiquement.

### 1. Créer un compte GitHub (2 minutes)
Va sur https://github.com/signup, entre ton email et choisis un mot de passe. C'est gratuit.

### 2. Créer un nouveau dépôt
- Une fois connecté, clique sur le bouton **"+"** en haut à droite → **"New repository"**.
- Nom du dépôt : `sigi-app`
- Laisse-le en **Public** ou **Private** (les deux fonctionnent, Private si tu veux garder le code caché).
- Ne coche aucune case (pas de README, pas de .gitignore — ils sont déjà dans le dossier).
- Clique **"Create repository"**.

### 3. Envoyer les fichiers
- Sur la page du dépôt vide, clique sur **"uploading an existing file"**.
- Ouvre le dossier `sigi-app` sur ton ordinateur (celui que je t'ai fourni), sélectionne **tout son contenu** (tous les fichiers et dossiers, y compris le dossier caché `.github`), et **glisse-les** dans la zone de dépôt de GitHub.
- ⚠️ Attention : sur certains ordinateurs, le dossier `.github` (qui commence par un point) est masqué. Active l'affichage des fichiers cachés dans ton explorateur de fichiers avant de faire le glisser-déposer, sinon la fabrication automatique ne se déclenchera pas.
- En bas de page, clique **"Commit changes"**.

### 4. Laisser GitHub fabriquer l'installateur
- Clique sur l'onglet **"Actions"** en haut de la page du dépôt.
- Tu verras une fabrication ("Build Sigi") démarrer automatiquement — patiente 3 à 5 minutes.
- Une fois terminé (coche verte ✅), clique sur cette fabrication, puis tout en bas sur **"Sigi-installateur-windows"** pour télécharger un fichier `.zip`.
- Dézippe-le : tu obtiens un fichier `Sigi Setup 1.0.0.exe` — c'est ton installateur, prêt à donner aux boutiques.

### 5. Pour toute future mise à jour
Reviens sur la page du dépôt, remplace les fichiers modifiés (bouton "Add file" → "Upload files"), commit — un nouvel installateur se fabrique automatiquement.

## Utilisation locale (si tu as un développeur ou tu veux tester avant sur ta propre machine)
```
npm install
npm start
```
