from sqlalchemy import exists, select
from sqlalchemy.orm import Session

from app.modules.games.domain.game_result import GameResult
from app.modules.games.infrastructure.orm import GameResultRecord


def _to_domain(r: GameResultRecord) -> GameResult:
    return GameResult(id=r.id, booking_id=r.booking_id, room_id=r.room_id, team_name=r.team_name,
                      escaped=r.escaped, duration_seconds=r.duration_seconds,
                      hints_used=r.hints_used, recorded_at=r.recorded_at)


class SqlGameResultRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, result: GameResult) -> GameResult:
        record = GameResultRecord(
            booking_id=result.booking_id, room_id=result.room_id, team_name=result.team_name,
            escaped=result.escaped, duration_seconds=result.duration_seconds,
            hints_used=result.hints_used, recorded_at=result.recorded_at,
        )
        self._session.add(record)
        self._session.flush()
        return _to_domain(record)

    def exists_for_booking(self, booking_id: int) -> bool:
        return bool(self._session.scalar(select(exists().where(GameResultRecord.booking_id == booking_id))))

    def find_all(self, room_id: int | None = None) -> list[GameResult]:
        query = select(GameResultRecord).order_by(GameResultRecord.recorded_at.desc())
        if room_id is not None:
            query = query.where(GameResultRecord.room_id == room_id)
        return [_to_domain(r) for r in self._session.scalars(query)]
