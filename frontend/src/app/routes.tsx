import { CalendarDays, DoorOpen, Gamepad2, LayoutDashboard, Ticket, Users, type LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import { BookingsPage } from '../features/bookings'
import { DashboardPage, useSlotLabels } from '../features/dashboard'
import { GamesPage } from '../features/games'
import { PlanningPage } from '../features/planning'
import { RoomsPage } from '../features/rooms'
import { StaffPage } from '../features/staff'

/** Planning enrichi : on lui injecte les étiquettes calculées par la composition. */
function PlanningWithLabels() {
  return <PlanningPage useLabels={useSlotLabels} />
}

/**
 * Seul endroit qui connaît toutes les features, comme main.py côté backend.
 * Ajouter une page = ajouter une ligne ici.
 */
export interface Route {
  path: string
  label: string
  icon: LucideIcon
  page: ComponentType
}

export const ROUTES: Route[] = [
  { path: '', label: 'Tableau de bord', icon: LayoutDashboard, page: DashboardPage },
  { path: 'planning', label: 'Planning', icon: CalendarDays, page: PlanningWithLabels },
  { path: 'reservations', label: 'Réservations', icon: Ticket, page: BookingsPage },
  { path: 'salles', label: 'Salles', icon: DoorOpen, page: RoomsPage },
  { path: 'parties', label: 'Parties', icon: Gamepad2, page: GamesPage },
  { path: 'staff', label: 'Staff', icon: Users, page: StaffPage },
]
