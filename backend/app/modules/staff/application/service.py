"""Cas d'usage du module Staff."""
from dataclasses import dataclass

from app.modules.staff.application.ports import AssignmentRepository, GameMasterRepository, SlotDirectory
from app.modules.staff.domain.game_master import Assignment, GameMaster
from app.shared.errors import BusinessRuleError, ConflictError, NotFoundError


@dataclass(frozen=True)
class GameMasterData:
    first_name: str
    last_name: str
    email: str
    is_active: bool = True


class StaffService:
    def __init__(self, game_masters: GameMasterRepository, assignments: AssignmentRepository,
                 slots: SlotDirectory) -> None:
        self._game_masters = game_masters
        self._assignments = assignments
        self._slots = slots

    # --- Maîtres du jeu ---
    def hire(self, data: GameMasterData) -> GameMaster:
        return self._game_masters.add(GameMaster(**data.__dict__))

    def get(self, game_master_id: int) -> GameMaster:
        game_master = self._game_masters.get(game_master_id)
        if game_master is None:
            raise NotFoundError(f"Maître du jeu {game_master_id} introuvable.")
        return game_master

    def find_all(self) -> list[GameMaster]:
        return self._game_masters.find_all()

    def update(self, game_master_id: int, data: GameMasterData) -> GameMaster:
        self.get(game_master_id)
        return self._game_masters.update(GameMaster(**data.__dict__, id=game_master_id))

    # --- Affectations ---
    def assign(self, game_master_id: int, slot_id: int) -> Assignment:
        game_master = self.get(game_master_id)
        if not game_master.is_active:
            raise BusinessRuleError("Ce maître du jeu n'est plus actif.")
        slot = self._slots.get_slot(slot_id)
        if slot.is_cancelled:
            raise BusinessRuleError("Impossible d'affecter quelqu'un à un créneau annulé.")
        if self._assignments.find_by_slot(slot_id):
            raise ConflictError("Ce créneau a déjà un maître du jeu.")

        assignment = Assignment(game_master_id, slot_id, slot.starts_at, slot.ends_at)
        if any(assignment.overlaps(a) for a in self._assignments.find_all(game_master_id)):
            raise ConflictError(f"{game_master.first_name} anime déjà une partie sur cet horaire.")
        return self._assignments.add(assignment)

    def list_assignments(self, game_master_id: int | None = None) -> list[Assignment]:
        return self._assignments.find_all(game_master_id)

    def unassign(self, assignment_id: int) -> None:
        if self._assignments.get(assignment_id) is None:
            raise NotFoundError(f"Affectation {assignment_id} introuvable.")
        self._assignments.delete(assignment_id)

    def on_slot_cancelled(self, slot_id: int) -> None:
        """Réaction à l'événement SlotCancelled : le maître du jeu est libéré."""
        assignment = self._assignments.find_by_slot(slot_id)
        if assignment:
            self._assignments.delete(assignment.id)
