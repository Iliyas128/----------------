export interface WorkScheduleProps {
  employeeName: string;
  schedule: string;
}

export class WorkScheduleColumn {
  public render({ employeeName, schedule }: WorkScheduleProps): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "schedule-card";

    const title = document.createElement("h3");
    title.textContent = "Режим работы";
    title.className = "schedule-card__title";

    const label = document.createElement("span");
    label.className = "schedule-card__label";
    label.textContent = employeeName;

    const value = document.createElement("div");
    value.className = "schedule-card__value";
    value.textContent = schedule;

    wrapper.append(title, label, value);
    return wrapper;
  }
}

