import type { NewEmployeePayload } from "../types";

export class AddEmployeeModal {
  private wrapper: HTMLDivElement;
  private form: HTMLFormElement;
  private nameInput: HTMLInputElement;
  private scheduleInput: HTMLInputElement;
  private companySelect: HTMLSelectElement;
  private submitCallback?: (payload: NewEmployeePayload) => void;

  constructor() {
    this.wrapper = document.createElement("div");
    this.wrapper.className = "add-employee-modal";

    const backdrop = document.createElement("div");
    backdrop.className = "add-employee-modal__backdrop";
    backdrop.addEventListener("click", () => this.close());

    const body = document.createElement("div");
    body.className = "add-employee-modal__body";

    const title = document.createElement("h3");
    title.className = "add-employee-modal__title";
    title.textContent = "Новый сотрудник";

    this.form = document.createElement("form");
    this.form.className = "add-employee-modal__form";
    this.form.addEventListener("submit", (event) => this.handleSubmit(event));

    const nameField = document.createElement("label");
    nameField.className = "add-employee-modal__field";
    nameField.textContent = "ФИО";
    this.nameInput = document.createElement("input");
    this.nameInput.type = "text";
    this.nameInput.required = true;
    this.nameInput.placeholder = "Иван Иванов";
    nameField.appendChild(this.nameInput);

    const companyField = document.createElement("label");
    companyField.className = "add-employee-modal__field";
    companyField.textContent = "Компания";
    this.companySelect = document.createElement("select");
    this.companySelect.required = true;
    companyField.appendChild(this.companySelect);

    const scheduleField = document.createElement("label");
    scheduleField.className = "add-employee-modal__field";
    scheduleField.textContent = "График (например 5/2)";
    this.scheduleInput = document.createElement("input");
    this.scheduleInput.type = "text";
    this.scheduleInput.placeholder = "5/2";
    this.scheduleInput.required = true;
    scheduleField.appendChild(this.scheduleInput);

    const buttons = document.createElement("div");
    buttons.className = "add-employee-modal__buttons";

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Добавить";
    submitButton.className = "add-employee-modal__submit";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Отмена";
    cancelButton.className = "add-employee-modal__cancel";
    cancelButton.addEventListener("click", () => this.close());

    buttons.append(submitButton, cancelButton);

    this.form.append(nameField, companyField, scheduleField, buttons);
    body.append(title, this.form);
    this.wrapper.append(backdrop, body);
    document.body.appendChild(this.wrapper);
  }

  public open(options: { companies: string[]; onSubmit: (payload: NewEmployeePayload) => void }): void {
    this.submitCallback = options.onSubmit;
    this.populateCompanies(options.companies);
    this.nameInput.value = "";
    this.scheduleInput.value = "";
    this.wrapper.classList.add("add-employee-modal--visible");
    this.nameInput.focus();
  }

  public close(): void {
    this.wrapper.classList.remove("add-employee-modal--visible");
  }

  private populateCompanies(companies: string[]): void {
    this.companySelect.innerHTML = "";
    companies.forEach((company) => {
      const option = document.createElement("option");
      option.value = company;
      option.textContent = company;
      this.companySelect.appendChild(option);
    });
  }

  private handleSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const trimmedName = this.nameInput.value.trim();
    const trimmedSchedule = this.scheduleInput.value.trim();

    if (!trimmedName || !trimmedSchedule) {
      return;
    }

    this.submitCallback?.({
      name: trimmedName,
      schedule: trimmedSchedule,
      company: this.companySelect.value
    });

    this.close();
  }
}

