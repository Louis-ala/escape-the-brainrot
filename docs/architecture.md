# Architecture

## 1. Vue d'ensemble

L'application est un **monolithe modulaire** : un seul déployable (une API, une base), découpé en **modules métier** aux frontières strictes. Chaque module est construit selon la **Clean Architecture** (aussi appelée architecture hexagonale, ou « ports & adapters »).

On cherche à réunir :
- la **simplicité d'un monolithe** : un seul processus, une seule base, des transactions ACID, un déploiement en une commande ;
- l'**isolation des microservices** : chaque module a son code, ses tables et son API publique, et on pourrait l'extraire en service séparé sans réécrire son métier.

## 2. Diagrammes C4

### Niveau 1 · Contexte

```mermaid
flowchart LR
    accueil["👤 Personnel d'accueil<br/>et gérant"]
    app["Escape the Brainrot<br/>Back-office de gestion"]
    accueil -- "planifie, réserve,<br/>affecte, saisit les résultats" --> app
```

### Niveau 2 · Conteneurs

```mermaid
flowchart LR
    user["👤 Accueil<br/>(navigateur)"]
    subgraph Docker Compose
        web["Frontend<br/>React + TypeScript (Vite)<br/>:5173"]
        api["API monolithe modulaire<br/>FastAPI (Python)<br/>:8000"]
        db[("PostgreSQL<br/>5 schémas")]
    end
    user -- HTTPS --> web
    web -- "JSON /api (proxy Vite)" --> api
    api -- "SQL (SQLAlchemy)" --> db
```

### Niveau 3 · Composants (les modules de l'API)

```mermaid
flowchart TB
    main["main.py<br/>composition des modules"]
    subgraph Modules
        rooms["rooms<br/>Salles"]
        planning["planning<br/>Créneaux"]
        bookings["bookings<br/>Réservations"]
        staff["staff<br/>Maîtres du jeu"]
        games["games<br/>Parties"]
    end
    shared["shared<br/>config · DB · bus d'événements · erreurs"]
    bus(("Bus d'événements<br/>en mémoire"))

    main --> rooms & planning & bookings & staff & games
    planning -- "public.py" --> rooms
    bookings -- "public.py" --> rooms
    bookings -- "public.py" --> planning
    staff -- "public.py" --> planning
    games -- "public.py" --> bookings
    planning -. "publie SlotCancelled" .-> bus
    bus -. "notifie" .-> staff
    Modules --> shared
```

Le graphe de dépendances est **acyclique** : `rooms ← planning ← bookings ← games`, et `staff` dépend de `planning`. Aucun module ne dépend d'un module qui dépend de lui.

## 3. Les couches d'un module (Clean Architecture)

```mermaid
flowchart LR
    api["api/<br/>routes FastAPI<br/>schémas Pydantic"] --> application
    infra["infrastructure/<br/>repositories SQLAlchemy<br/>adapters vers autres modules"] --> application
    application["application/<br/>cas d'usage (service)<br/>ports (Protocol)"] --> domain["domain/<br/>entités, règles métier<br/>Python pur"]
```

**Règle de dépendance** : les flèches pointent toujours vers le domaine. Le domaine ne connaît ni FastAPI, ni SQLAlchemy, ni les autres modules.

| Couche | Contient | Exemple (`bookings`) |
|---|---|---|
| `domain/` | Entités et invariants | `Booking.cancel()` refuse d'annuler une réservation déjà jouée |
| `application/` | Cas d'usage + **ports** (interfaces) | `BookingService.book()` ; ports `SlotScheduler`, `PricingPolicy`, `BookingRepository` |
| `infrastructure/` | **Adapters** qui implémentent les ports | `SqlBookingRepository`, `PlanningModuleScheduler` (appelle `planning.public`) |
| `api/` | Traduction HTTP ⇄ cas d'usage | `POST /api/bookings` → `BookingService.book()` |
| `public.py` | Contrat exposé aux autres modules | `BookingsFacade.get_booking()`, `mark_completed()` |

**Inversion de dépendance.** `bookings` a besoin de réserver un créneau, mais sa couche application ne connaît que le port `SlotScheduler`. C'est l'adapter `PlanningModuleScheduler` (infrastructure) qui appelle `planning.public.PlanningFacade`. On pourrait remplacer le module Planning par un microservice HTTP en écrivant un autre adapter, sans toucher au métier des réservations.

**Couche anti-corruption.** Chaque module traduit les données reçues dans ses propres types : `planning.SlotInfo` devient `bookings.SlotSnapshot`. Un changement interne d'un module ne se propage pas aux autres.

## 4. Communication entre modules

| Mécanisme | Quand | Exemple |
|---|---|---|
| **Appel synchrone** via `public.py` | On a besoin d'une réponse, ou l'opération doit pouvoir échouer | `bookings` demande à `planning` de bloquer le créneau ; si c'est impossible, la réservation est refusée |
| **Événement** via le bus en mémoire | On informe sans attendre de réponse, et l'émetteur n'a pas à connaître les récepteurs | `planning` publie `SlotCancelled` ; `staff` libère le maître du jeu affecté |

Le bus exécute les handlers **dans la même transaction** que l'émetteur : si un handler échoue, toute l'opération est annulée.

## 5. Données : un schéma PostgreSQL par module

```mermaid
erDiagram
    ROOMS_rooms {
        int id PK
        string name
        int duration_minutes
        int min_players
        int max_players
        decimal price_per_player
    }
    PLANNING_slots {
        int id PK
        int room_id "réf. logique, pas de FK"
        datetime starts_at
        datetime ends_at
        string status
    }
    BOOKINGS_bookings {
        int id PK
        int slot_id "réf. logique"
        int room_id "réf. logique"
        string team_name
        int players_count
        decimal total_price
        string status
    }
    STAFF_game_masters {
        int id PK
        string first_name
        string last_name
    }
    STAFF_assignments {
        int id PK
        int game_master_id FK
        int slot_id "réf. logique, unique"
    }
    GAMES_results {
        int id PK
        int booking_id "réf. logique, unique"
        int room_id
        bool escaped
        int duration_seconds
        int hints_used
    }
    STAFF_game_masters ||--o{ STAFF_assignments : "anime"
```

- Chaque module ne lit et n'écrit **que ses propres tables**.
- **Aucune clé étrangère entre schémas.** La seule FK relie deux tables du même module (`staff`). Les références entre modules sont des identifiants « logiques », vérifiés par le code via les façades.
- Quelques données sont **recopiées** (snapshot) quand c'est utile : `games.results.team_name` permet d'afficher le classement sans interroger `bookings`.

## 6. Flux d'une réservation

```mermaid
sequenceDiagram
    actor A as Accueil
    participant R as bookings/api (router)
    participant S as BookingService
    participant P as adapter → planning.public
    participant T as adapter → rooms.public
    participant DB as PostgreSQL

    A->>R: POST /api/bookings {slot_id, équipe, joueurs}
    Note over R,DB: une requête = une transaction (session partagée)
    R->>S: book(BookingRequest)
    S->>P: get_slot(slot_id)
    P-->>S: SlotSnapshot
    S->>T: quote(room_id, joueurs)
    T-->>S: prix (refus si capacité dépassée → 422)
    S->>P: reserve(slot_id)
    P-->>S: ok (refus si déjà pris → 409)
    S->>DB: INSERT bookings.bookings
    R-->>A: 201 Created + réservation
    Note over R,DB: COMMIT avant la réponse ; ROLLBACK si une étape échoue
```

## 7. Gestion des erreurs

Le domaine lève des erreurs **métier** (`NotFoundError`, `ConflictError`, `BusinessRuleError`) sans rien savoir de HTTP. Un seul handler (`app/shared/http.py`) les traduit en 404, 409 ou 422. Le frontend affiche le message tel quel, à côté de l'action qui a échoué.

## 8. Le frontend, en miroir

Le front reprend le même découpage :
- `features/<module>/` regroupe l'appel à l'API, les types, les composants et la page d'un module ;
- `features/<module>/index.ts` joue le rôle de `public.py` : les autres features n'importent que depuis ce fichier ;
- `features/dashboard` est la seule feature qui en **compose** plusieurs ;
- `app/routes.tsx` est le seul fichier qui connaît toutes les features, comme `main.py` côté backend.
- **Injection de dépendances côté front** : la page Planning affiche les équipes et les maîtres du jeu sans importer `bookings` ni `staff`. `routes.tsx` lui injecte le hook `useSlotLabels` (défini dans la feature de composition `dashboard`), de la même façon que `main.py` branche les handlers d'événements des modules.

## 9. Évolutions possibles

- **Extraire un module en microservice** : remplacer son adapter (`*_adapter.py`) par un client HTTP et le bus en mémoire par un broker (RabbitMQ, Kafka). Le domaine et les cas d'usage ne changent pas.
- **Migrations versionnées** avec Alembic (aujourd'hui `create_all` au démarrage, voir ADR 0005).
- **Vérifier les frontières automatiquement** avec un linter d'imports (ex. import-linter) en CI.
- **Authentification** des membres du staff.
