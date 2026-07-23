## Objectif

Corriger la vulnérabilité de sécurité de niveau élevé dans `react-router-dom` (6.30.1) — XSS via Open Redirects (GHSA-2w69-qvjg-hvjx). Cela résoudra aussi la vulnérabilité moyenne (GHSA-9jcx-v3wj-wh4m) sur le même package.

## Étapes

1. **Mettre à jour `react-router-dom`** vers la dernière version 6.x sécurisée (>= 6.31 ou 7.x selon compatibilité). La version 7 introduit des changements majeurs, donc on privilégiera 6.31+ pour éviter tout impact sur le code existant.
2. **Régénérer le lockfile** pour propager la correction.
3. **Vérifier** que l'app compile et que la navigation (routes `/` et `*` définies dans `src/App.tsx`) fonctionne toujours.
4. **Re-scanner** les dépendances pour confirmer que les vulnérabilités haute et moyenne ont disparu.

## Détails techniques

- Le projet utilise uniquement `BrowserRouter`, `Routes`, `Route` (voir `src/App.tsx`), API stable depuis longtemps → mise à jour sans risque en restant sur la v6.
- Commande : `bun add react-router-dom@^6.31.0` (ou plus récent dans la branche 6.x).
- Aucune modification de code applicatif n'est nécessaire.

## Résultat attendu

- Finding `vulnerable_dependencies_high` marqué comme corrigé.
- Finding `vulnerable_dependencies_medium` (même package) également corrigé.
- Aucun impact fonctionnel sur le site.
