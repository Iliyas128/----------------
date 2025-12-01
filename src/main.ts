import { employees as seedEmployees } from "./data/employees.js";
import {
  buildAttendanceMonth,
  findAttendanceByKey,
  getMonthOptions,
  parseMonthKey
} from "./utils/calendar.js";
import { EmployeeList } from "./components/EmployeeList.js";
import { WorkScheduleColumn } from "./components/WorkScheduleColumn.js";
import { MonthlySummaryColumn } from "./components/MonthlySummaryColumn.js";
import { CalendarHeader } from "./components/CalendarHeader.js";
import { CalendarGrid } from "./components/CalendarGrid.js";
import { CalendarModal } from "./components/CalendarModal.js";
import { StatusLegend } from "./components/StatusLegend.js";
import { AddEmployeeModal } from "./components/AddEmployeeModal.js";
import type {
  AttendanceMonth,
  DayStatus,
  Employee,
  MonthOption,
  NewEmployeePayload
} from "./types";

interface AttendanceState {
  selectedEmployeeId: string;
  selectedMonthKey: string;
  selectedCompany: string;
}

class AttendanceApp {
  private readonly root: HTMLElement | null;
  private readonly monthOptions = getMonthOptions(seedEmployees);
  private readonly state: AttendanceState;
  private employees: Employee[] = [...seedEmployees];

  private readonly employeeList = new EmployeeList();
  private readonly workSchedule = new WorkScheduleColumn();
  private readonly monthlySummary = new MonthlySummaryColumn();
  private readonly calendarHeader = new CalendarHeader();
  private readonly calendarGrid = new CalendarGrid();
  private readonly modal = new CalendarModal();
  private readonly statusLegend = new StatusLegend();
  private readonly addEmployeeModal = new AddEmployeeModal();

  private employeeColumn?: HTMLElement;
  private scheduleColumn?: HTMLElement;
  private summaryColumn?: HTMLElement;
  private calendarHeaderContainer?: HTMLElement;
  private calendarGridContainer?: HTMLElement;
  private calendarContext?: HTMLElement;
  private monthSelect?: HTMLSelectElement;
  private companySelect?: HTMLSelectElement;

  constructor(rootId: string) {
    this.root = document.getElementById(rootId);
    const defaultEmployeeId = this.employees[0]?.id ?? "";
    const defaultMonthKey = this.monthOptions[0]?.key ?? "";
    this.state = {
      selectedEmployeeId: defaultEmployeeId,
      selectedMonthKey: defaultMonthKey,
      selectedCompany: "all"
    };

    if (this.root) {
      this.render();
    } else {
      console.warn(`Контейнер с id="${rootId}" не найден.`);
    }
  }

  private render(): void {
    if (!this.root) {
      return;
    }

    this.root.innerHTML = "";
    const app = document.createElement("div");
    app.className = "attendance-app";

    app.appendChild(this.renderHeader());
    app.appendChild(this.renderBody());

    this.root.appendChild(app);
    this.updateView();
  }

  private renderHeader(): HTMLElement {
    const header = document.createElement("div");
    header.className = "attendance-app__header";

    const title = document.createElement("h1");
    title.className = "attendance-app__title";
    title.textContent = "Табель посещаемости";

    const controls = document.createElement("div");
    controls.className = "attendance-app__controls";

    const label = document.createElement("label");
    label.textContent = "Месяц:";

    this.monthSelect = document.createElement("select");
    this.monthSelect.className = "attendance-app__select";
    this.monthSelect.addEventListener("change", (event) => {
      const target = event.target as HTMLSelectElement;
      this.handleMonthChange(target.value);
    });

    this.populateMonthOptions();

    label.appendChild(this.monthSelect);
    controls.appendChild(label);

    const companyLabel = document.createElement("label");
    companyLabel.textContent = "Компания:";
    this.companySelect = document.createElement("select");
    this.companySelect.className = "attendance-app__select";
    this.companySelect.addEventListener("change", (event) => {
      const target = event.target as HTMLSelectElement;
      this.handleCompanyChange(target.value);
    });
    this.populateCompanyOptions();
    companyLabel.appendChild(this.companySelect);
    controls.appendChild(companyLabel);

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "attendance-app__add-btn";
    addButton.textContent = "Добавить сотрудника";
    addButton.addEventListener("click", () => this.openAddEmployeeModal());

    controls.appendChild(this.statusLegend.render());
    controls.appendChild(addButton);

    header.append(title, controls);
    return header;
  }

  private renderBody(): HTMLElement {
    const table = document.createElement("div");
    table.className = "attendance-table";

    this.employeeColumn = document.createElement("div");
    this.employeeColumn.className =
      "attendance-table__column attendance-table__column--employees";

    this.scheduleColumn = document.createElement("div");
    this.scheduleColumn.className =
      "attendance-table__column attendance-table__column--schedule";

    this.summaryColumn = document.createElement("div");
    this.summaryColumn.className =
      "attendance-table__column attendance-table__column--summary";

    const scrollable = document.createElement("div");
    scrollable.className = "attendance-table__scrollable";

    this.calendarHeaderContainer = document.createElement("div");
    this.calendarGridContainer = document.createElement("div");
    this.calendarContext = document.createElement("div");
    this.calendarContext.className = "calendar-context";

    scrollable.append(this.calendarContext, this.calendarHeaderContainer, this.calendarGridContainer);
    table.append(
      this.employeeColumn,
      this.scheduleColumn,
      this.summaryColumn,
      scrollable
    );

    return table;
  }

  private populateMonthOptions(): void {
    if (!this.monthSelect) {
      return;
    }

    this.monthSelect.innerHTML = "";
    this.monthOptions.forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option.key;
      opt.textContent = option.label;
      if (option.key === this.state.selectedMonthKey) {
        opt.selected = true;
      }
      this.monthSelect?.appendChild(opt);
    });
  }

  private populateCompanyOptions(): void {
    if (!this.companySelect) {
      return;
    }

    this.companySelect.innerHTML = "";
    const options = ["all", ...this.getCompanyOptions()];
    options.forEach((company) => {
      const option = document.createElement("option");
      option.value = company;
      option.textContent = company === "all" ? "Все компании" : company;
      if (company === this.state.selectedCompany) {
        option.selected = true;
      }
      this.companySelect?.appendChild(option);
    });
  }

  private updateView(): void {
    this.ensureSelectedEmployeeVisible();
    this.renderEmployeeList();
    this.renderScheduleColumn();
    this.renderSummaryColumn();
    this.renderCalendarSection();
  }

  private renderEmployeeList(): void {
    if (!this.employeeColumn) {
      return;
    }

    const visibleEmployees = this.getFilteredEmployees();
    const list = this.employeeList.render({
      employees: visibleEmployees,
      selectedEmployeeId: this.state.selectedEmployeeId,
      onSelect: (id) => this.handleEmployeeChange(id)
    });

    this.employeeColumn.replaceChildren(list);
  }

  private renderScheduleColumn(): void {
    if (!this.scheduleColumn) {
      return;
    }

    const employee = this.getSelectedEmployee();
    if (!employee) {
      this.scheduleColumn.textContent = "Нет данных по сотруднику";
      return;
    }

    const card = this.workSchedule.render({
      employeeName: employee.name,
      schedule: employee.schedule
    });

    this.scheduleColumn.replaceChildren(card);
  }

  private renderSummaryColumn(): void {
    if (!this.summaryColumn) {
      return;
    }

    const employee = this.getSelectedEmployee();
    const summary = employee?.monthlySummaries[this.state.selectedMonthKey];
    const summaryView = this.monthlySummary.render({ summary });
    this.summaryColumn.replaceChildren(summaryView);
  }

  private renderCalendarSection(): void {
    if (
      !this.calendarHeaderContainer ||
      !this.calendarGridContainer ||
      !this.calendarContext
    ) {
      return;
    }

    const employee = this.getSelectedEmployee();
    const attendanceRecord = employee
      ? findAttendanceByKey(employee.attendance, this.state.selectedMonthKey)
      : undefined;

    const monthMetadata = this.monthOptions.find(
      (option) => option.key === this.state.selectedMonthKey
    );

    if (!monthMetadata) {
      this.setCalendarPlaceholder("Нет данных для выбранного месяца.");
      return;
    }

    const recordToRender =
      attendanceRecord ?? this.buildFallbackAttendance(employee, monthMetadata);

    if (!recordToRender) {
      this.setCalendarPlaceholder("Нет данных для выбранного месяца.");
      return;
    }

    const header = this.calendarHeader.render({
      monthLabel: recordToRender.label,
      daysInMonth: recordToRender.daysInMonth
    });
    const grid = this.calendarGrid.render({
      daysInMonth: recordToRender.daysInMonth,
      statuses: recordToRender.dayStatuses,
      onCellClick: (day, status) => this.handleCellClick(day, status)
    });

    this.calendarContext.textContent = employee
      ? `${employee.name} • ${employee.company} • режим ${employee.schedule}`
      : "Выберите сотрудника";

    this.calendarHeaderContainer.replaceChildren(header);
    this.calendarGridContainer.replaceChildren(grid);
  }

  private setCalendarPlaceholder(message: string): void {
    if (
      !this.calendarHeaderContainer ||
      !this.calendarGridContainer ||
      !this.calendarContext
    ) {
      return;
    }

    const placeholder = document.createElement("p");
    placeholder.className = "calendar-placeholder";
    placeholder.textContent = message;

    this.calendarHeaderContainer.replaceChildren(placeholder);
    this.calendarGridContainer.replaceChildren();
    this.calendarContext.textContent = "";
  }

  private handleEmployeeChange(employeeId: string): void {
    this.state.selectedEmployeeId = employeeId;
    this.updateView();
  }

  private handleCompanyChange(company: string): void {
    this.state.selectedCompany = company;
    this.ensureSelectedEmployeeVisible();
    this.renderEmployeeList();
    this.renderScheduleColumn();
    this.renderSummaryColumn();
    this.renderCalendarSection();
  }

  private handleMonthChange(monthKey: string): void {
    this.state.selectedMonthKey = monthKey;
    this.updateView();
  }

  private handleCellClick(day: number, status: DayStatus): void {
    const employee = this.getSelectedEmployee();
    const attendanceRecord = this.getSelectedAttendance();
    if (!employee || !attendanceRecord) {
      return;
    }

    this.modal.open({
      employeeName: employee.name,
      day,
      monthLabel: attendanceRecord.label,
      status
    });
  }

  private getSelectedEmployee(): Employee | undefined {
    return this.employees.find((emp) => emp.id === this.state.selectedEmployeeId);
  }

  private getSelectedAttendance(): AttendanceMonth | undefined {
    const employee = this.getSelectedEmployee();
    if (!employee) {
      return undefined;
    }
    return findAttendanceByKey(employee.attendance, this.state.selectedMonthKey);
  }

  private getCompanyOptions(): string[] {
    const unique = new Set<string>();
    this.employees.forEach((emp) => unique.add(emp.company));
    return Array.from(unique).sort((a, b) => a.localeCompare(b, "ru"));
  }

  private getFilteredEmployees(): Employee[] {
    if (this.state.selectedCompany === "all") {
      return this.employees;
    }
    return this.employees.filter((emp) => emp.company === this.state.selectedCompany);
  }

  private ensureSelectedEmployeeVisible(): void {
    const visibleEmployees = this.getFilteredEmployees();
    if (visibleEmployees.length === 0) {
      this.state.selectedEmployeeId = "";
      return;
    }
    const exists = visibleEmployees.some((emp) => emp.id === this.state.selectedEmployeeId);
    if (!exists) {
      this.state.selectedEmployeeId = visibleEmployees[0].id;
    }
  }

  private buildFallbackAttendance(
    employee: Employee | undefined,
    monthMetadata: MonthOption
  ): AttendanceMonth | undefined {
    if (!employee) {
      return undefined;
    }
    const { year, monthIndex } = parseMonthKey(monthMetadata.key);
    return buildAttendanceMonth(year, monthIndex, {}, employee.schedule);
  }
  private openAddEmployeeModal(): void {
    const companies = this.getCompanyOptions();
    this.addEmployeeModal.open({
      companies,
      onSubmit: (payload) => this.handleAddEmployee(payload)
    });
  }

  private handleAddEmployee(payload: NewEmployeePayload): void {
    const newEmployee: Employee = {
      id: `emp-${Date.now()}`,
      name: payload.name,
      company: payload.company,
      schedule: payload.schedule,
      monthlySummaries: {},
      attendance: []
    };

    this.employees.push(newEmployee);
    this.state.selectedCompany = payload.company;
    this.state.selectedEmployeeId = newEmployee.id;
    this.populateCompanyOptions();
    if (this.companySelect) {
      this.companySelect.value = payload.company;
    }
    this.updateView();
  }
}

new AttendanceApp("attendance-root");

