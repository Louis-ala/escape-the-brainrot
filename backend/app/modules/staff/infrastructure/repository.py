from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.staff.domain.game_master import Assignment, GameMaster
from app.modules.staff.infrastructure.orm import AssignmentRecord, GameMasterRecord


def _gm_to_domain(r: GameMasterRecord) -> GameMaster:
    return GameMaster(id=r.id, first_name=r.first_name, last_name=r.last_name,
                      email=r.email, is_active=r.is_active)


def _assignment_to_domain(r: AssignmentRecord) -> Assignment:
    return Assignment(id=r.id, game_master_id=r.game_master_id, slot_id=r.slot_id,
                      starts_at=r.starts_at, ends_at=r.ends_at)


class SqlGameMasterRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, game_master: GameMaster) -> GameMaster:
        record = GameMasterRecord(first_name=game_master.first_name, last_name=game_master.last_name,
                                  email=game_master.email, is_active=game_master.is_active)
        self._session.add(record)
        self._session.flush()
        return _gm_to_domain(record)

    def get(self, game_master_id: int) -> GameMaster | None:
        record = self._session.get(GameMasterRecord, game_master_id)
        return _gm_to_domain(record) if record else None

    def find_all(self) -> list[GameMaster]:
        query = select(GameMasterRecord).order_by(GameMasterRecord.last_name)
        return [_gm_to_domain(r) for r in self._session.scalars(query)]

    def update(self, game_master: GameMaster) -> GameMaster:
        record = self._session.get_one(GameMasterRecord, game_master.id)
        record.first_name = game_master.first_name
        record.last_name = game_master.last_name
        record.email = game_master.email
        record.is_active = game_master.is_active
        self._session.flush()
        return _gm_to_domain(record)


class SqlAssignmentRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, assignment: Assignment) -> Assignment:
        record = AssignmentRecord(game_master_id=assignment.game_master_id, slot_id=assignment.slot_id,
                                  starts_at=assignment.starts_at, ends_at=assignment.ends_at)
        self._session.add(record)
        self._session.flush()
        return _assignment_to_domain(record)

    def get(self, assignment_id: int) -> Assignment | None:
        record = self._session.get(AssignmentRecord, assignment_id)
        return _assignment_to_domain(record) if record else None

    def find_all(self, game_master_id: int | None = None) -> list[Assignment]:
        query = select(AssignmentRecord).order_by(AssignmentRecord.starts_at)
        if game_master_id is not None:
            query = query.where(AssignmentRecord.game_master_id == game_master_id)
        return [_assignment_to_domain(r) for r in self._session.scalars(query)]

    def find_by_slot(self, slot_id: int) -> Assignment | None:
        record = self._session.scalar(select(AssignmentRecord).where(AssignmentRecord.slot_id == slot_id))
        return _assignment_to_domain(record) if record else None

    def delete(self, assignment_id: int) -> None:
        self._session.delete(self._session.get_one(AssignmentRecord, assignment_id))
        self._session.flush()
