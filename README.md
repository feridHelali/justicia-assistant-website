# مساعد القاضي — الموقع التعريفي

Site vitrine et page de téléchargement de **Justicia Assistant / مساعد القاضي**, en arabe (RTL).
Idée et auteur du logiciel : Lazhar LATAOUI. Propriété intellectuelle : Alfa Computers & Consulting.

- Astro (site 100 % statique), hébergé sur Render (`render.yaml`, Blueprint « static site »).
- Les fichiers à télécharger (installateur, ZIP portable, guide PDF) sont publiés comme **Releases GitHub de ce dépôt**
  (le dépôt de l'application est privé). Les liens « latest/download » de `src/config.ts` suivent la dernière release.
- Remarques des visiteurs : formulaire envoyé directement à Web3Forms (rien n'est stocké sur Render, qui est éphémère).
- CSP stricte à empreintes (Astro `security.csp`) + en-têtes Render. Aucune police, aucun script tiers ; YouTube
  (youtube-nocookie) n'est chargé qu'au clic.

## Commandes

```bash
npm ci
npm run sync     # copie le guide et les captures depuis ../JusticiaAssistant (à lancer en local après chaque version)
npm test         # logique de la démo F2/F3 et de l'outil de date
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Nouvelle version du logiciel

1. Dans `../JusticiaAssistant` : `./build.ps1 release` (captures régénérées si l'interface a changé).
2. Ici : `npm run sync`, puis mettre à jour `release` (version, tailles, SHA-256) dans `src/config.ts`.
3. `gh release create vX.Y.Z JusticiaAssistant-Setup.exe JusticiaAssistant-Portable.zip JusticiaAssistant-Guide.pdf`
   (noms SANS numéro de version : les liens du site restent valables).
4. `git push` : Render reconstruit le site.

## Vidéos

Remplir les identifiants YouTube dans `videos` (`src/config.ts`). Un identifiant vide affiche « قريباً ».
