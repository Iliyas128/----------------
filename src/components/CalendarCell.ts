import type { DayEntry } from "../types";
import { STATUS_CLASS_MAP, getStatusLabel } from "../constants/statuses.js";

export class CalendarCell {
  public create(
    day: number,
    entry: DayEntry,
    onClick: (day: number, entry: DayEntry) => void
  ): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";

    const status = entry.status;

    button.className = [
      "calendar-cell",
      STATUS_CLASS_MAP[status] ?? (status ? "calendar-cell--worked" : "")
    ]
      .filter(Boolean)
      .join(" ");
    const summaryParts = [
      `${day} число`,
      getStatusLabel(status),
      entry.arrival && entry.departure ? `${entry.arrival}–${entry.departure}` : ""
    ]
      .filter(Boolean)
      .join(" — ");
    button.setAttribute("aria-label", summaryParts);
    button.title = summaryParts;

    const dayLabel = document.createElement("span");
    dayLabel.className = "calendar-cell__day";
    dayLabel.textContent = `${day}`;

    const statusLabel = document.createElement("span");
    statusLabel.className = "calendar-cell__status";
    statusLabel.textContent = status || "—";

    button.append(dayLabel, statusLabel);
    button.addEventListener("click", () => onClick(day, entry));
    return button;
  }
}

