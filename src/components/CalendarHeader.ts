export interface CalendarHeaderProps {
  monthLabel: string;
  daysInMonth: number;
}

export class CalendarHeader {
  public render({ monthLabel, daysInMonth }: CalendarHeaderProps): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "calendar-header";

    const month = document.createElement("div");
    month.className = "calendar-header__month";
    month.textContent = monthLabel;

    const daysRow = document.createElement("div");
    daysRow.className = "calendar-header__days";
    daysRow.style.gridTemplateColumns = `repeat(${daysInMonth}, minmax(48px, 1fr))`;

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dayEl = document.createElement("div");
      dayEl.className = "calendar-header__day";
      dayEl.textContent = String(day);
      daysRow.appendChild(dayEl);
    }

    wrapper.append(month, daysRow);
    return wrapper;
  }
}

