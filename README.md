# NEON//BYTE — Cyber Portfolio

Un portfolio one-page responsive en français, ambiance terminal/cyberpunk avec accents rose néon et cyan. L'illustration du personnage est réalisée en CSS : aucune image externe obligatoire.

## Lancer le site

1. Décompresser le dossier.
2. Ouvrir `index.html` dans un navigateur.
3. Pour développer confortablement, ouvrir le dossier dans VS Code et utiliser l'extension **Live Server**.

## Personnalisation rapide

- **Nom / marque :** rechercher `NEON//BYTE` dans `index.html`.
- **Présentation :** modifier la section `#about`.
- **Compétences :** modifier les cartes dans `#skills` et les largeurs des barres dans `style.css`.
- **Projets :** remplacer les trois cartes de `#projects` par tes vrais projets et leurs liens.
- **Contact :** remplacer `hello@example.com` par ton adresse e-mail dans le `mailto:`.
- **Couleurs :** modifier les variables `--pink`, `--cyan` et `--bg` au début de `css/style.css`.

## Publier sur GitHub Pages

1. Crée un dépôt GitHub, par exemple `neon-byte-portfolio`.
2. Ajoute les fichiers de ce dossier à la racine du dépôt (`index.html`, `css/`, `js/`, `README.md`).
3. Dans **Settings → Pages**, choisis **Deploy from a branch**, puis `main` et `/ (root)`.
4. Enregistre : GitHub Pages publiera le site et affichera son URL dans cette même section.

## Arborescence

```text
neon-femboy-hacker/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── main.js
```

Aucune dépendance JavaScript ni étape de compilation. Les polices Google Fonts nécessitent une connexion internet ; le site garde une police de secours si elles ne chargent pas.
