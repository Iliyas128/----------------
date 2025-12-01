import type { DayStatus } from "../types";
import { CalendarCell } from "./CalendarCell.js";

export interface CalendarGridProps {
  daysInMonth: number;
  statuses: Record<number, DayStatus>;
  onCellClick: (day: number, status: DayStatus) => void;
}

export class CalendarGrid {
  private cellFactory = new CalendarCell();

  public render({ daysInMonth, statuses, onCellClick }: CalendarGridProps): HTMLElement {
    const grid = document.createElement("div");
    grid.className = "calendar-grid";
    grid.style.gridTemplateColumns = `repeat(${daysInMonth}, minmax(48px, 1fr))`;

    for (let day = 1; day <= daysInMonth; day += 1) {
      const status = statuses[day] ?? "✓";
      const cell = this.cellFactory.create(day, status, onCellClick);
      grid.appendChild(cell);
    }

    return grid;
  }
}

