"""Remplit l'application avec des données de DÉMONSTRATION (fictives), via l'API REST.

Passer par l'API plutôt que par la base garantit que les données respectent
toutes les règles métier des modules.

Usage : python backend/scripts/seed_demo.py [http://localhost:8000]
"""
import json
import sys
import urllib.error
import urllib.request
from datetime import datetime, timedelta

API = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000") + "/api"


def call(method: str, path: str, body: dict | None = None) -> dict | None:
    data = json.dumps(body).encode() if body is not None else None
    request = urllib.request.Request(API + path, data=data, method=method,
                                     headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request) as response:
            return json.loads(response.read() or "null")
    except urllib.error.HTTPError as error:
        print(f"  ! {method} {path} -> {error.code} {error.read().decode()}")
        return None


def main() -> None:
    rooms = [
        call("POST", "/rooms", r) for r in [
            {"name": "Le Manoir Hanté", "theme": "Horreur", "difficulty": "hard", "duration_minutes": 60,
             "min_players": 2, "max_players": 6, "price_per_player": "25.00"},
            {"name": "Le Labo Interdit", "theme": "Science folle", "difficulty": "medium", "duration_minutes": 75,
             "min_players": 3, "max_players": 7, "price_per_player": "28.00"},
            {"name": "La Cellule 404", "theme": "Prison numérique", "difficulty": "expert", "duration_minutes": 45,
             "min_players": 2, "max_players": 5, "price_per_player": "22.00"},
            {"name": "Le Bunker du Wi-Fi perdu", "theme": "Post-apo", "difficulty": "easy", "duration_minutes": 60,
             "min_players": 2, "max_players": 8, "price_per_player": "20.00"},
        ]
    ]
    gms = [
        call("POST", "/staff/game-masters", g) for g in [
            {"first_name": "Alex", "last_name": "Martin", "email": "alex@escape-brainrot.fr"},
            {"first_name": "Inès", "last_name": "Benali", "email": "ines@escape-brainrot.fr"},
            {"first_name": "Tom", "last_name": "Renard", "email": "tom@escape-brainrot.fr"},
        ]
    ]

    # Premier créneau : la prochaine demi-heure pleine, au moins 30 min plus tard.
    now = datetime.now().replace(second=0, microsecond=0)
    base = now + timedelta(minutes=30 - now.minute % 30 + 30)
    teams = ["Les Curieux", "Brain Lag", "Team Rizz", "Les Sigma", "Skibidi Squad", "Ohio Express", "Les Cerveaux Frits"]
    t = 0
    for day in range(2):
        for i, room in enumerate(rooms):
            start = base + timedelta(days=day, minutes=15 * i)
            for n in range(3):
                slot = call("POST", "/slots", {"room_id": room["id"], "starts_at": start.isoformat()})
                start += timedelta(minutes=room["duration_minutes"] + 30)
                if slot and (n + i) % 3 != 2:
                    booking = call("POST", "/bookings", {
                        "slot_id": slot["id"], "team_name": teams[t % len(teams)],
                        "contact_email": f"equipe{t}@exemple.fr", "players_count": room["min_players"] + (t % 3),
                    })
                    if booking and (t % 2 == 0):
                        call("POST", "/staff/assignments", {"game_master_id": gms[t % 3]["id"], "slot_id": slot["id"]})
                    t += 1

    # Quelques résultats pour alimenter le classement.
    confirmed = call("GET", "/bookings?status=confirmed") or []
    for k, booking in enumerate(confirmed[-4:]):
        call("POST", "/games/results", {"booking_id": booking["id"], "escaped": k != 2,
                                        "duration_seconds": 2400 + k * 410, "hints_used": k % 3})
    print(f"OK : {len(rooms)} salles, {len(gms)} maîtres du jeu, {t} réservations.")


if __name__ == "__main__":
    main()
