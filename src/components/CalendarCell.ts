import type { DayStatus } from "../types";
import { STATUS_CLASS_MAP, getStatusLabel } from "../constants/statuses.js";

export class CalendarCell {
  public create(
    day: number,
    status: DayStatus,
    onClick: (day: number, status: DayStatus) => void
  ): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";

    button.className = [
      "calendar-cell",
      STATUS_CLASS_MAP[status] ?? (status ? "calendar-cell--worked" : "")
    ]
      .filter(Boolean)
      .join(" ");
    button.setAttribute("aria-label", `${day} число — ${getStatusLabel(status)}`);

    const dayLabel = document.createElement("span");
    dayLabel.className = "calendar-cell__day";
    dayLabel.textContent = `${day} число`;

    const statusLabel = document.createElement("span");
    statusLabel.className = "calendar-cell__status";
    statusLabel.textContent = status || "—";

    button.append(dayLabel, statusLabel);
    button.addEventListener("click", () => onClick(day, status));
    return button;
  }
}

