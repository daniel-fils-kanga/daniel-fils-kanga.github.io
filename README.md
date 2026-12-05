# Portfolio de Daniel Fils Kanga

Site publié sur **https://daniel-fils-kanga.github.io**, construit avec [Astro](https://astro.build).

## Voir le site sur son ordinateur

```
npm install      (une seule fois)
npm run dev
```
Puis ouvrir http://localhost:4321 dans le navigateur. Chaque modification enregistrée s'affiche aussitôt.

## Publier une modification

```
git add .
git commit -m "Décris ta modification"
git push
```
GitHub reconstruit et republie le site tout seul en 1 à 2 minutes (onglet **Actions** du dépôt).

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| L'accueil, le profil, le texte d'intro | `src/pages/index.astro` |
| Les cartes de projets, les compétences | `src/data/projects.ts` |
| Une page projet | `src/pages/projets/…` |
| Le bloc contact | `src/components/Contact.astro` |
| Les couleurs, les polices | `src/styles/global.css` |
| Les photos, le CV | dossier `public/` |

## Écrire un nouvel article dans le journal

1. Copier `src/content/journal/robot-quadrupede-calibrage.md` et le renommer, par exemple `mon-nouvel-article.md`.
2. Changer le titre, le résumé, la date et le projet en haut du fichier.
3. Écrire le texte en dessous (`## Titre` pour un intertitre).
4. Publier : l'article apparaît automatiquement sur l'accueil.

## Ajouter une photo

Mettre l'image dans `public/images/` (de préférence en .webp ou .jpg, moins de 300 Ko), puis l'utiliser avec le chemin `/images/nom-du-fichier.webp`.
