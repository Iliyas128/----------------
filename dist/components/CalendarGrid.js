import { CalendarCell } from "./CalendarCell.js";
export class CalendarGrid {
    constructor() {
        this.cellFactory = new CalendarCell();
    }
    render({ daysInMonth, statuses, onCellClick }) {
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
