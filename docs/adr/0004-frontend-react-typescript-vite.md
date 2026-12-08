# 0004 · Frontend en React + TypeScript + Vite

## Contexte
Les deux options étaient HTML/CSS/JS natif et React + TypeScript avec Vite.

## Décision
**React + TypeScript**, outillé par **Vite**. Pas de routeur ni de gestionnaire d'état externe : une navigation par ancre (`#/planning`) et des hooks maison (`useAsync`, `useAction`) suffisent.

## Justification
- **TypeScript** : les types de chaque feature (`features/*/api.ts`) décrivent le contrat JSON de l'API. Une incohérence avec le backend se voit à la compilation.
- **Découpage par feature** : `features/<module>/` reflète `modules/<module>/` du backend, et `index.ts` joue le rôle de `public.py`. L'architecture se lit de la même façon des deux côtés.
- **Vite** : démarrage instantané, et un **proxy** `/api` qui évite la configuration CORS en développement.

## Alternatives écartées
- **HTML/CSS/JS natif** : aucune dépendance, mais il aurait fallu réinventer les composants, l'état et le rendu, et le découpage en modules aurait été moins lisible. Moins défendable dans un projet noté sur l'architecture.
- **React Router, Redux, React Query** : utiles à plus grande échelle, superflus pour 6 écrans.

## Conséquences
- ✅ Une structure front qui raconte la même histoire que le back.
- ✅ Des erreurs de contrat détectées à la compilation.
- ⚠️ Les types TypeScript sont écrits à la main. On pourrait les générer depuis l'OpenAPI de FastAPI (ex. openapi-typescript).
