# 0007 · Une requête HTTP = une transaction

## Contexte
Réserver touche deux modules : `planning` (bloquer le créneau) et `bookings` (enregistrer). Il ne faut jamais se retrouver avec un créneau bloqué sans réservation.

## Décision
Une session SQLAlchemy est ouverte par requête (dépendance `get_session` avec `yield`). Elle est partagée par tous les modules appelés pendant la requête, et :
- **commit** si le traitement réussit ;
- **rollback** si une erreur est levée, quel que soit le module.

On déclare la dépendance avec `Depends(get_session, scope="function")` (FastAPI ≥ 0.121) pour que le commit ait lieu **avant** l'envoi de la réponse : un échec de commit renvoie donc bien une erreur au client.

## Alternatives écartées
- **Commit dans chaque repository** : la réservation pourrait être à moitié faite.
- **Sagas / compensation** : nécessaires en microservices, inutiles quand une transaction ACID est disponible.

## Conséquences
- ✅ Atomicité entre modules, gratuitement.
- ⚠️ C'est un avantage propre au monolithe : en passant aux microservices, il faudrait le remplacer par une saga.
