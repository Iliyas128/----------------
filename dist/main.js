import { employees as seedEmployees } from "./data/employees.js";
import { buildAttendanceMonth, findAttendanceByKey, getMonthOptions, parseMonthKey } from "./utils/calendar.js";
import { EmployeeList } from "./components/EmployeeList.js";
import { WorkScheduleColumn } from "./components/WorkScheduleColumn.js";
import { MonthlySummaryColumn } from "./components/MonthlySummaryColumn.js";
import { CalendarHeader } from "./components/CalendarHeader.js";
import { CalendarGrid } from "./components/CalendarGrid.js";
import { CalendarModal } from "./components/CalendarModal.js";
import { StatusLegend } from "./components/StatusLegend.js";
import { AddEmployeeModal } from "./components/AddEmployeeModal.js";
class AttendanceApp {
    constructor(rootId) {
        this.monthOptions = getMonthOptions(seedEmployees);
        this.employees = [...seedEmployees];
        this.employeeList = new EmployeeList();
        this.workSchedule = new WorkScheduleColumn();
        this.monthlySummary = new MonthlySummaryColumn();
        this.calendarHeader = new CalendarHeader();
        this.calendarGrid = new CalendarGrid();
        this.modal = new CalendarModal();
        this.statusLegend = new StatusLegend();
        this.addEmployeeModal = new AddEmployeeModal();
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
        table.append(this.employeeColumn, this.scheduleColumn, this.summaryColumn, scrollable);
        return table;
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
        this.ensureSelectedEmployeeVisible();
        this.renderEmployeeList();
        this.renderScheduleColumn();
        this.renderSummaryColumn();
        this.renderCalendarSection();
    }
    renderEmployeeList() {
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
    renderScheduleColumn() {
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
    renderSummaryColumn() {
        if (!this.summaryColumn) {
            return;
        }
        const employee = this.getSelectedEmployee();
        const summary = employee?.monthlySummaries[this.state.selectedMonthKey];
        const summaryView = this.monthlySummary.render({ summary });
        this.summaryColumn.replaceChildren(summaryView);
    }
    renderCalendarSection() {
        if (!this.calendarHeaderContainer ||
            !this.calendarGridContainer ||
            !this.calendarContext) {
            return;
        }
        const employee = this.getSelectedEmployee();
        const attendanceRecord = employee
            ? findAttendanceByKey(employee.attendance, this.state.selectedMonthKey)
            : undefined;
        const monthMetadata = this.monthOptions.find((option) => option.key === this.state.selectedMonthKey);
        if (!monthMetadata) {
            this.setCalendarPlaceholder("Нет данных для выбранного месяца.");
            return;
        }
        const recordToRender = attendanceRecord ?? this.buildFallbackAttendance(employee, monthMetadata);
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
    setCalendarPlaceholder(message) {
        if (!this.calendarHeaderContainer ||
            !this.calendarGridContainer ||
            !this.calendarContext) {
            return;
        }
        const placeholder = document.createElement("p");
        placeholder.className = "calendar-placeholder";
        placeholder.textContent = message;
        this.calendarHeaderContainer.replaceChildren(placeholder);
        this.calendarGridContainer.replaceChildren();
        this.calendarContext.textContent = "";
    }
    handleEmployeeChange(employeeId) {
        this.state.selectedEmployeeId = employeeId;
        this.updateView();
    }
    handleCompanyChange(company) {
        this.state.selectedCompany = company;
        this.ensureSelectedEmployeeVisible();
        this.renderEmployeeList();
        this.renderScheduleColumn();
        this.renderSummaryColumn();
        this.renderCalendarSection();
    }
    handleMonthChange(monthKey) {
        this.state.selectedMonthKey = monthKey;
        this.updateView();
    }
    handleCellClick(day, status) {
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
    getSelectedEmployee() {
        return this.employees.find((emp) => emp.id === this.state.selectedEmployeeId);
    }
    getSelectedAttendance() {
        const employee = this.getSelectedEmployee();
        if (!employee) {
            return undefined;
        }
        return findAttendanceByKey(employee.attendance, this.state.selectedMonthKey);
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
    ensureSelectedEmployeeVisible() {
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
    buildFallbackAttendance(employee, monthMetadata) {
        if (!employee) {
            return undefined;
        }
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
        this.state.selectedEmployeeId = newEmployee.id;
        this.populateCompanyOptions();
        if (this.companySelect) {
            this.companySelect.value = payload.company;
        }
        this.updateView();
    }
}
new AttendanceApp("attendance-root");
