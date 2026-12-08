# 0005 · PostgreSQL avec un schéma par module

## Contexte
Dans un monolithe modulaire, le risque principal est la base partagée : un module qui lit les tables d'un autre crée un couplage invisible.

## Décision
- Une seule instance **PostgreSQL**, mais **un schéma par module** (`rooms`, `planning`, `bookings`, `staff`, `games`). Chaque module déclare son propre `DeclarativeBase` avec `MetaData(schema="<module>")`.
- **Aucune clé étrangère entre schémas** : les références entre modules sont des identifiants « logiques », vérifiés par le code via les façades.
- Au démarrage, chaque module crée son schéma et ses tables (`create_all`).

## Alternatives écartées
- **Toutes les tables dans `public`** : on ne voit plus qui possède quoi.
- **Une base par module** : isolation maximale, mais on perd les transactions locales (voir ADR 0007). C'est l'étape suivante si on passe aux microservices.
- **Alembic dès maintenant** : c'est la bonne pratique en production, mais ça alourdit le projet. Repoussé ; on l'adoptera dès que le schéma devra évoluer avec des données existantes.

## Conséquences
- ✅ La propriété des données est explicite et visible dans la base (`\dn`).
- ✅ Un module peut être extrait avec ses données sans démêler de clés étrangères.
- ⚠️ L'intégrité référentielle entre modules n'est plus garantie par la base, mais par le code.
- ⚠️ `create_all` ne gère pas les migrations : modifier une table existante demande de recréer la base en développement.
