# 0001 · Monolithe modulaire plutôt que microservices

## Contexte
Une équipe de 5, un délai court, un domaine (escape game) qui se découpe naturellement en 5 sous-domaines. Le projet doit montrer une architecture moderne et propre, sans complexité d'infrastructure inutile.

## Décision
Un **monolithe modulaire** : une seule application FastAPI et une seule base PostgreSQL, découpées en 5 modules (`rooms`, `planning`, `bookings`, `staff`, `games`) qui ne communiquent que par des contrats explicites (`public.py`, événements).

## Alternatives écartées
- **Microservices** : 5 services, 5 bases, un broker, une passerelle API et des transactions distribuées (sagas). Trop coûteux pour le besoin, et une réservation (bloquer un créneau puis enregistrer) deviendrait une transaction distribuée.
- **Monolithe « en couches » classique** (`controllers/`, `services/`, `models/` globaux) : simple au départ, mais rien n'empêche un service de toucher toutes les tables. Les frontières métier disparaissent et le code devient un « plat de spaghettis ».

## Conséquences
- ✅ Un seul déploiement (`docker compose up`), débogage simple, transactions ACID.
- ✅ Chaque membre de l'équipe possède un module, ce qui limite les conflits de code.
- ✅ Extraction possible d'un module en microservice plus tard (voir ADR 0006).
- ⚠️ Les frontières tiennent par **discipline** (convention `public.py`), pas par le réseau. On peut les vérifier automatiquement avec un linter d'imports.
- ⚠️ Un seul processus : un module ne peut pas monter en charge indépendamment des autres.
