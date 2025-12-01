import type { DayEntry } from "../types";
import { CalendarCell } from "./CalendarCell.js";

export interface CalendarGridProps {
  daysInMonth: number;
  entries: Record<number, DayEntry>;
  onCellClick: (day: number, entry: DayEntry) => void;
}

export class CalendarGrid {
  private cellFactory = new CalendarCell();

  public render({ daysInMonth, entries, onCellClick }: CalendarGridProps): HTMLElement {
    const grid = document.createElement("div");
    grid.className = "calendar-grid";
    grid.style.gridTemplateColumns = `repeat(${daysInMonth}, minmax(48px, 1fr))`;

    for (let day = 1; day <= daysInMonth; day += 1) {
      const entry = entries[day] ?? { status: "✓", arrival: "09:00", departure: "18:00" };
      const cell = this.cellFactory.create(day, entry, onCellClick);
      grid.appendChild(cell);
    }

    return grid;
  }
}

