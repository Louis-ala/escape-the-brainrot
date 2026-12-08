# 0006 · Façades synchrones + bus d'événements en mémoire

## Contexte
Les modules ont besoin les uns des autres : une réservation bloque un créneau, l'annulation d'un créneau doit libérer le maître du jeu, etc.

## Décision
Deux mécanismes, chacun avec son usage :

1. **Façade synchrone** (`public.py`) quand l'appelant a besoin d'une **réponse** ou que l'opération doit pouvoir **échouer**. Ex. `bookings` → `PlanningFacade.reserve_slot()`.
   L'appelant ne l'utilise jamais directement dans son métier : il passe par un **port** et un **adapter** (couche anti-corruption).
2. **Événement de domaine** publié sur un **bus en mémoire** (`shared/events.py`) quand l'émetteur **informe** sans attendre de réponse. Ex. `planning` publie `SlotCancelled`, `staff` s'y abonne. Planning ne sait pas que Staff existe.

Règle : le graphe de dépendances entre modules reste **acyclique**. Si A dépend déjà de B, B ne peut pas appeler A : il publie un événement.

## Alternatives écartées
- **Tout en appels directs** : `planning` devrait appeler `staff`, alors que `staff` dépend déjà de `planning`. Le cycle rendrait les deux modules inséparables.
- **Un broker (RabbitMQ, Kafka)** : asynchrone et durable, mais c'est de l'infrastructure lourde et une cohérence « à terme » inutile dans un seul processus.

## Conséquences
- ✅ Couplage minimal et dépendances explicites.
- ✅ Chemin de migration clair : façade → client HTTP, bus en mémoire → broker.
- ⚠️ Les handlers s'exécutent dans la transaction de l'émetteur : un handler lent ralentit la requête d'origine.
