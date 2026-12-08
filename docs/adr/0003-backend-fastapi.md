# 0003 · Backend en Python / FastAPI

## Contexte
Les deux options envisagées étaient Python / FastAPI et un backend JavaScript (Express ou NestJS).

## Décision
**FastAPI**, avec SQLAlchemy 2 (ORM) et Pydantic (validation).

## Justification
- **`APIRouter` + `include_router`** : chaque module expose son router, et `main.py` les assemble. Le monolithe modulaire se voit directement dans le code.
- **Injection de dépendances native (`Depends`)** : c'est le mécanisme qui branche les adapters sur les ports. L'inversion de dépendance de la Clean Architecture ne demande donc aucune librairie supplémentaire.
- **Pydantic** : les DTO HTTP valident les entrées, et la documentation **OpenAPI / Swagger** (`/docs`) est générée automatiquement. C'est utile à l'équipe front et à la soutenance.
- **Python** : lisible, adapté à un domaine riche en règles métier.

## Alternatives écartées
- **Express** : aucune structure imposée ; il aurait fallu tout inventer (DI, validation, documentation).
- **NestJS** : un concept de « module » intégré et très adapté au monolithe modulaire, mais plus lourd (décorateurs, beaucoup de code répétitif) et moins familier pour l'équipe. C'était une alternative crédible.

## Conséquences
- ✅ Un backend compact et auto-documenté.
- ⚠️ FastAPI n'impose pas les frontières entre modules : c'est notre convention (`public.py`) qui les garantit.
- ⚠️ Deux langages dans le projet (Python et TypeScript). Le contrat entre les deux est l'API JSON, documentée par OpenAPI.
