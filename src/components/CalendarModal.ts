import type { ModalPayload } from "../types";

export class CalendarModal {
  private wrapper: HTMLDivElement;
  private titleEl: HTMLHeadingElement;
  private descriptionEl: HTMLParagraphElement;

  constructor() {
    this.wrapper = document.createElement("div");
    this.wrapper.className = "calendar-modal";

    const backdrop = document.createElement("div");
    backdrop.className = "calendar-modal__backdrop";
    backdrop.addEventListener("click", () => this.close());

    const body = document.createElement("div");
    body.className = "calendar-modal__body";

    this.titleEl = document.createElement("h3");
    this.titleEl.className = "calendar-modal__title";
    this.titleEl.textContent = "Детали дня";

    this.descriptionEl = document.createElement("p");
    this.descriptionEl.textContent = "Заготовка модального окна.";

    const closeButton = document.createElement("button");
    closeButton.className = "calendar-modal__close";
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.addEventListener("click", () => this.close());

    body.append(closeButton, this.titleEl, this.descriptionEl);
    this.wrapper.append(backdrop, body);
    document.body.appendChild(this.wrapper);
  }

  public open(payload: ModalPayload): void {
    this.titleEl.textContent = `${payload.day} ${payload.monthLabel}`;
    const arrival = payload.arrival ?? "—";
    const departure = payload.departure ?? "—";
    this.descriptionEl.textContent = `${payload.employeeName}: статус «${payload.status}». Прибытие: ${arrival}, уход: ${departure}.`;
    this.wrapper.classList.add("calendar-modal--visible");
  }

  public close(): void {
    this.wrapper.classList.remove("calendar-modal--visible");
  }
}

