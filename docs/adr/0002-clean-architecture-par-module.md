# 0002 · Clean Architecture (ports & adapters) dans chaque module

## Contexte
Les règles métier (chevauchement des créneaux, capacité, pénalité d'indices…) sont le cœur du projet. On veut pouvoir les lire, les tester et les faire évoluer sans être gêné par le framework ou la base de données.

## Décision
Chaque module est découpé en quatre couches : `domain` → `application` → `infrastructure` / `api`, avec la **règle de dépendance** (tout pointe vers le domaine).
- Le **domaine** est en Python pur (`dataclass`), sans import de FastAPI ni de SQLAlchemy.
- La couche **application** déclare ses besoins sous forme de **ports** (`typing.Protocol`).
- L'**infrastructure** fournit les **adapters** (repository SQLAlchemy, adapters vers les autres modules).
- La **composition** (quel adapter pour quel port) se fait dans `infrastructure/factory.py`, puis est injectée par `Depends` de FastAPI.

## Alternatives écartées
- **Modèles SQLAlchemy utilisés comme entités métier** : moins de code, mais le métier dépend alors de l'ORM et les règles se dispersent dans les routes.
- **Un service par cas d'usage** (une classe par cas d'usage) : plus « pur », mais ça multiplie les fichiers. Un service applicatif par module suffit à notre échelle.

## Conséquences
- ✅ Les règles métier tiennent dans quelques fichiers lisibles (`domain/*.py`).
- ✅ Le domaine se teste sans base de données ; un port se remplace par un faux en test.
- ✅ Changer de base ou de framework ne touche pas le métier.
- ⚠️ Plus de code « de traduction » (ORM ⇄ entité, entité ⇄ DTO) : c'est le prix de l'isolation.
