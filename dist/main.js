import { employees as seedEmployees } from "./data/employees.js";
import { buildAttendanceMonth, findAttendanceByKey, getMonthOptions, parseMonthKey } from "./utils/calendar.js";
import { CalendarHeader } from "./components/CalendarHeader.js";
import { CalendarGrid } from "./components/CalendarGrid.js";
import { CalendarModal } from "./components/CalendarModal.js";
import { StatusLegend } from "./components/StatusLegend.js";
import { AddEmployeeModal } from "./components/AddEmployeeModal.js";
class AttendanceApp {
    constructor(rootId) {
        this.monthOptions = getMonthOptions(seedEmployees);
        this.employees = [...seedEmployees];
        this.calendarHeader = new CalendarHeader();
        this.calendarGrid = new CalendarGrid();
        this.modal = new CalendarModal();
        this.statusLegend = new StatusLegend();
        this.addEmployeeModal = new AddEmployeeModal();
        this.root = document.getElementById(rootId);
        const defaultMonthKey = this.monthOptions[0]?.key ?? "";
        this.state = {
            selectedMonthKey: defaultMonthKey,
            selectedCompany: "all"
        };
        if (this.root) {
            this.render();
        }
        else {
            console.warn(`Контейнер с id="${rootId}" не найден.`);
        }
    }
    render() {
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
    renderHeader() {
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
            const target = event.target;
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
            const target = event.target;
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
    renderBody() {
        this.boardContainer = document.createElement("div");
        this.boardContainer.className = "attendance-board";
        return this.boardContainer;
    }
    populateMonthOptions() {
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
    populateCompanyOptions() {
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
    updateView() {
        this.populateMonthOptions();
        this.populateCompanyOptions();
        this.renderBoard();
    }
    renderBoard() {
        const board = this.boardContainer;
        if (!board) {
            return;
        }
        const monthMetadata = this.monthOptions.find((option) => option.key === this.state.selectedMonthKey);
        board.innerHTML = "";
        if (!monthMetadata) {
            const placeholder = document.createElement("p");
            placeholder.className = "calendar-placeholder";
            placeholder.textContent = "Нет данных для выбранного месяца.";
            board.appendChild(placeholder);
            return;
        }
        const headerRow = this.createBoardHeader(monthMetadata);
        board.appendChild(headerRow);
        const employees = this.getFilteredEmployees();
        if (employees.length === 0) {
            const empty = document.createElement("p");
            empty.className = "calendar-placeholder";
            empty.textContent = "Нет сотрудников для отображения.";
            board.appendChild(empty);
            return;
        }
        employees.forEach((employee) => {
            const attendanceRecord = findAttendanceByKey(employee.attendance, this.state.selectedMonthKey) ??
                this.buildFallbackAttendance(employee, monthMetadata);
            if (!attendanceRecord) {
                return;
            }
            const row = this.createEmployeeRow(employee, attendanceRecord, monthMetadata.key);
            board.appendChild(row);
        });
    }
    createBoardHeader(monthMetadata) {
        const row = document.createElement("div");
        row.className = "attendance-board__row attendance-board__row--header";
        row.appendChild(this.createHeaderCell("ФИО / Компания", "employee"));
        row.appendChild(this.createHeaderCell("Режим работы", "schedule"));
        row.appendChild(this.createHeaderCell("Итоги (от/оп/пр)", "summary"));
        const calendarHeaderWrapper = document.createElement("div");
        calendarHeaderWrapper.className = "attendance-board__calendar";
        const calendarHeader = this.calendarHeader.render({
            monthLabel: monthMetadata.label,
            daysInMonth: monthMetadata.daysInMonth
        });
        calendarHeaderWrapper.appendChild(calendarHeader);
        row.appendChild(calendarHeaderWrapper);
        return row;
    }
    createHeaderCell(label, modifier) {
        const cell = document.createElement("div");
        cell.className = `attendance-board__cell attendance-board__cell--${modifier}`;
        cell.textContent = label;
        return cell;
    }
    createEmployeeRow(employee, attendance, monthKey) {
        const row = document.createElement("div");
        row.className = "attendance-board__row";
        row.appendChild(this.createEmployeeInfoCell(employee));
        row.appendChild(this.createScheduleCell(employee));
        row.appendChild(this.createSummaryCell(employee, monthKey));
        const calendarWrapper = document.createElement("div");
        calendarWrapper.className = "attendance-board__calendar";
        const grid = this.calendarGrid.render({
            daysInMonth: attendance.daysInMonth,
            entries: attendance.dayStatuses,
            onCellClick: (day, entry) => this.handleCellClick(employee, attendance, day, entry)
        });
        calendarWrapper.appendChild(grid);
        row.appendChild(calendarWrapper);
        return row;
    }
    createEmployeeInfoCell(employee) {
        const cell = document.createElement("div");
        cell.className = "attendance-board__cell attendance-board__cell--employee";
        const name = document.createElement("div");
        name.className = "attendance-board__name";
        name.textContent = employee.name;
        const company = document.createElement("div");
        company.className = "attendance-board__company";
        company.textContent = employee.company;
        cell.append(name, company);
        return cell;
    }
    createScheduleCell(employee) {
        const cell = document.createElement("div");
        cell.className = "attendance-board__cell attendance-board__cell--schedule";
        cell.textContent = employee.schedule || "—";
        return cell;
    }
    createSummaryCell(employee, monthKey) {
        const cell = document.createElement("div");
        cell.className = "attendance-board__cell attendance-board__cell--summary";
        const summary = employee.monthlySummaries[monthKey];
        const worked = summary?.workedDays ?? 0;
        const late = summary?.lateArrivals ?? 0;
        const absences = summary?.absences ?? 0;
        cell.textContent = `${worked}/${late}/${absences}`;
        return cell;
    }
    handleCompanyChange(company) {
        this.state.selectedCompany = company;
        this.updateView();
    }
    handleMonthChange(monthKey) {
        this.state.selectedMonthKey = monthKey;
        this.updateView();
    }
    handleCellClick(employee, attendanceRecord, day, entry) {
        this.modal.open({
            employeeName: employee.name,
            day,
            monthLabel: attendanceRecord.label,
            status: entry.status,
            arrival: entry.arrival,
            departure: entry.departure
        });
    }
    getCompanyOptions() {
        const unique = new Set();
        this.employees.forEach((emp) => unique.add(emp.company));
        return Array.from(unique).sort((a, b) => a.localeCompare(b, "ru"));
    }
    getFilteredEmployees() {
        if (this.state.selectedCompany === "all") {
            return this.employees;
        }
        return this.employees.filter((emp) => emp.company === this.state.selectedCompany);
    }
    buildFallbackAttendance(employee, monthMetadata) {
        const { year, monthIndex } = parseMonthKey(monthMetadata.key);
        return buildAttendanceMonth(year, monthIndex, {}, employee.schedule);
    }
    openAddEmployeeModal() {
        const companies = this.getCompanyOptions();
        this.addEmployeeModal.open({
            companies,
            onSubmit: (payload) => this.handleAddEmployee(payload)
        });
    }
    handleAddEmployee(payload) {
        const newEmployee = {
            id: `emp-${Date.now()}`,
            name: payload.name,
            company: payload.company,
            schedule: payload.schedule,
            monthlySummaries: {},
            attendance: []
        };
        this.employees.push(newEmployee);
        this.state.selectedCompany = payload.company;
        this.populateCompanyOptions();
        if (this.companySelect) {
            this.companySelect.value = payload.company;
        }
        this.updateView();
    }
}
new AttendanceApp("attendance-root");
