# Escape the Brainrot · back-office

Application de gestion d'un escape game : **salles**, **planning**, **réservations**, **staff** et **parties**.
Projet d'école sur les architectures logicielles modernes : un **monolithe modulaire** organisé selon la **Clean Architecture**.

| Couche | Technologie |
|---|---|
| Frontend | React + TypeScript, Vite |
| Backend | Python, FastAPI, SQLAlchemy 2, Pydantic |
| Base de données | PostgreSQL (un schéma par module) |
| Exécution | Docker Compose |

## Lancer le projet

```bash
docker compose up --build
```

| Service | URL |
|---|---|
| Interface | http://localhost:5173 |
| API + documentation interactive (Swagger) | http://localhost:8000/docs |
| PostgreSQL (client SQL : DBeaver, psql…, pas un navigateur) | `localhost:5432`, base `escape_game` (escape / escape) |
| Adminer (consulter la base dans le navigateur) | http://localhost:8080 : système PostgreSQL, serveur `db`, utilisateur `escape`, mot de passe `escape`, base `escape_game` |

Pour remplir l'application avec des données de démonstration (fictives) :

```bash
python backend/scripts/seed_demo.py
```

### Sans Docker (développement)

```bash
# Base de données seule
docker compose up -d db

# Backend
cd backend
python -m venv .venv && .venv/Scripts/activate   # Windows (Linux/macOS : source .venv/bin/activate)
pip install -r requirements.txt
fastapi dev app/main.py

# Frontend
cd frontend
npm install
npm run dev
```

## Organisation du dépôt

```
backend/app/
  main.py              assemble les modules (le seul fichier qui les connaît tous)
  shared/              noyau partagé minimal : config, base de données, bus d'événements, erreurs
  modules/<module>/
    domain/            entités et règles métier (Python pur)
    application/       cas d'usage + ports (interfaces)
    infrastructure/    adapters : SQLAlchemy, appels aux autres modules
    api/               routes FastAPI + schémas JSON
    public.py          la SEULE porte d'entrée pour les autres modules
frontend/src/
  app/                 coquille et routes (le seul fichier qui connaît toutes les features)
  shared/              client HTTP, hooks, composants d'interface
  features/<module>/   miroir des modules du backend ; index.ts = API publique
docs/                  architecture, décisions (ADR), fiches modules
```

## Les 5 modules (un par membre de l'équipe)

| Module | Rôle | Dépend de |
|---|---|---|
| `rooms` | Salles, capacité, tarifs | aucun |
| `planning` | Créneaux, chevauchements, remise en état | rooms |
| `bookings` | Réservations, prix, annulation | rooms, planning |
| `staff` | Maîtres du jeu, affectations | planning (+ événement `SlotCancelled`) |
| `games` | Résultats, classement | bookings |

## Documentation

- [Architecture](docs/architecture.md) : vue d'ensemble, diagrammes C4, couches, flux d'une réservation
- [Modules](docs/modules.md) : fiche de chaque module (règles, endpoints, dépendances)
- [Décisions d'architecture (ADR)](docs/adr/) : pourquoi chaque choix
