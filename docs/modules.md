# Les modules

Chaque module a **un responsable** dans l'équipe de 5. Il possède son code backend (`backend/app/modules/<module>`), ses tables (schéma PostgreSQL du même nom) et sa feature frontend (`frontend/src/features/<module>`).

| Module | Responsable | Schéma PG | Préfixe API | Feature front |
|---|---|---|---|---|
| Salles | _à compléter_ | `rooms` | `/api/rooms` | `features/rooms` |
| Planning | _à compléter_ | `planning` | `/api/slots` | `features/planning` |
| Réservations | _à compléter_ | `bookings` | `/api/bookings` | `features/bookings` |
| Staff | _à compléter_ | `staff` | `/api/staff` | `features/staff` |
| Parties | _à compléter_ | `games` | `/api/games` | `features/games` |

Le tableau de bord (`features/dashboard`) et le socle (`shared/`, `main.py`) sont communs.

---

## Salles (`rooms`)

Catalogue des salles d'escape game. Module **feuille** : il ne dépend d'aucun autre.

**Règles métier** (`domain/room.py`)
- 1 joueur minimum, et maximum ≥ minimum.
- Durée d'une partie entre 30 et 180 min.
- Prix par joueur strictement positif.
- **Tarification** : `price_for(joueurs)` refuse une salle fermée ou un nombre de joueurs hors capacité.

**Endpoints** : `GET/POST /rooms`, `GET/PUT /rooms/{id}`

**API publique** (`public.py`) : `RoomsFacade.get_room(id) → RoomInfo`, `RoomsFacade.quote(id, joueurs) → prix`

---

## Planning (`planning`)

Créneaux de jeu planifiés dans les salles.

**Règles métier** (`domain/slot.py`)
- La fin d'un créneau est calculée à partir de la durée de la salle.
- Impossible de planifier dans le passé ou dans une salle fermée.
- **15 min de remise en état** entre deux créneaux d'une même salle (`conflicts_with`).
- Cycle de vie : `open` → `booked` → `open` (libéré) ; `open` → `cancelled`. Un créneau réservé ne peut pas être annulé directement.

**Endpoints** : `GET/POST /slots` (filtres `room_id`, `day`, `status`), `GET /slots/{id}`, `POST /slots/{id}/cancel`

**API publique** : `PlanningFacade.get_slot`, `reserve_slot`, `release_slot` ; événement **`SlotCancelled`**

**Dépend de** : `rooms` (durée, salle ouverte) via le port `RoomCatalog`

---

## Réservations (`bookings`)

Une équipe réserve un créneau libre.

**Règles métier** (`domain/booking.py`, `application/service.py`)
- Nom d'équipe obligatoire, e-mail valide, au moins 1 joueur.
- Le créneau doit être à venir et libre ; il est bloqué **dans la même transaction**.
- Le prix est calculé par le module Salles (qui vérifie aussi la capacité).
- Cycle de vie : `confirmed` → `cancelled` (libère le créneau) ou `confirmed` → `completed` (partie jouée).

**Endpoints** : `GET/POST /bookings` (filtre `status`), `GET /bookings/{id}`, `POST /bookings/{id}/cancel`

**API publique** : `BookingsFacade.get_booking`, `mark_completed`

**Dépend de** : `planning` (port `SlotScheduler`), `rooms` (port `PricingPolicy`)

---

## Staff (`staff`)

Maîtres du jeu et leurs affectations aux créneaux.

**Règles métier** (`domain/game_master.py`, `application/service.py`)
- Un seul maître du jeu par créneau.
- Un maître du jeu ne peut pas animer deux parties qui se chevauchent.
- Impossible d'affecter un maître du jeu inactif ou un créneau annulé.
- **Réaction à `SlotCancelled`** : l'affectation du créneau annulé est supprimée.

**Endpoints** : `GET/POST /staff/game-masters`, `PUT /staff/game-masters/{id}`, `GET/POST /staff/assignments`, `DELETE /staff/assignments/{id}`

**Dépend de** : `planning` (port `SlotDirectory`, et abonnement à l'événement)

---

## Parties (`games`)

Résultats des parties et classement.

**Règles métier** (`domain/game_result.py`)
- Seule une réservation **confirmée** peut recevoir un résultat, une seule fois ; elle passe alors à `completed`.
- **Score** = durée réelle + **2 min de pénalité par indice**.
- **Classement** : seules les équipes sorties comptent, le plus petit score gagne (`rank()`).

**Endpoints** : `POST/GET /games/results`, `GET /games/leaderboard` (filtres `room_id`, `limit`)

**Dépend de** : `bookings` (port `BookingRegistry`)

---

## Ajouter un module : la recette

1. Créer `backend/app/modules/<nom>/` avec `domain/`, `application/`, `infrastructure/`, `api/`, `public.py`, `module.py`.
2. Déclarer un `DeclarativeBase` avec `MetaData(schema="<nom>")`.
3. Pour appeler un autre module : définir un **port** dans `application/ports.py` et un **adapter** dans `infrastructure/` qui importe **uniquement** `<autre>/public.py`.
4. Ajouter le module à la liste `MODULES` de `main.py`.
5. Côté front : créer `features/<nom>/` avec un `index.ts`, puis l'ajouter à `app/routes.ts`.
