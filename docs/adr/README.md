# Architecture Decision Records

Chaque fiche documente **une** décision : le contexte, ce qu'on a choisi, les alternatives écartées et les conséquences (y compris les inconvénients assumés). Format inspiré de Michael Nygard.

| # | Décision | Statut |
|---|---|---|
| [0001](0001-monolithe-modulaire.md) | Monolithe modulaire plutôt que microservices | Acceptée |
| [0002](0002-clean-architecture-par-module.md) | Clean Architecture (ports & adapters) dans chaque module | Acceptée |
| [0003](0003-backend-fastapi.md) | Backend en Python / FastAPI | Acceptée |
| [0004](0004-frontend-react-typescript-vite.md) | Frontend en React + TypeScript + Vite | Acceptée |
| [0005](0005-postgresql-schema-par-module.md) | PostgreSQL avec un schéma par module | Acceptée |
| [0006](0006-communication-entre-modules.md) | Façades synchrones + bus d'événements en mémoire | Acceptée |
| [0007](0007-transaction-par-requete.md) | Une requête HTTP = une transaction | Acceptée |
| [0008](0008-identite-visuelle.md) | Identité visuelle « donjon néon » | Acceptée |
