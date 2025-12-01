import { getInitials } from "../utils/string.js";
const formatSummary = (employee, monthKey) => {
    const summary = employee.monthlySummaries[monthKey];
    const worked = summary?.workedDays ?? 0;
    const late = summary?.lateArrivals ?? 0;
    const absences = summary?.absences ?? 0;
    return `${worked}/${late}/${absences}`;
};
export class EmployeeList {
    render({ employees, selectedEmployeeId, selectedMonthKey, onSelect }) {
        const wrapper = document.createElement("div");
        wrapper.className = "employee-list";
        const title = document.createElement("h3");
        title.textContent = "Сотрудники";
        title.className = "employee-list__title";
        wrapper.appendChild(title);
        if (employees.length === 0) {
            const emptyState = document.createElement("p");
            emptyState.className = "employee-list__empty";
            emptyState.textContent = "Нет сотрудников для выбранной компании.";
            wrapper.appendChild(emptyState);
            return wrapper;
        }
        const list = document.createElement("div");
        list.className = "employee-list__items";
        employees.forEach((employee) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = [
                "employee-list__item",
                employee.id === selectedEmployeeId ? "employee-list__item--active" : ""
            ]
                .filter(Boolean)
                .join(" ");
            button.addEventListener("click", () => onSelect(employee.id));
            const avatar = document.createElement("div");
            avatar.className = "employee-list__avatar";
            avatar.textContent = getInitials(employee.name);
            const details = document.createElement("div");
            details.className = "employee-list__details";
            const name = document.createElement("span");
            name.className = "employee-list__name";
            name.textContent = employee.name;
            const company = document.createElement("span");
            company.className = "employee-list__company";
            company.textContent = employee.company;
            const meta = document.createElement("div");
            meta.className = "employee-list__meta";
            const schedule = document.createElement("span");
            schedule.className = "employee-list__schedule";
            schedule.textContent = `Режим: ${employee.schedule || "—"}`;
            const summary = document.createElement("span");
            summary.className = "employee-list__summary";
            summary.textContent = `Итоги: ${formatSummary(employee, selectedMonthKey)}`;
            meta.append(schedule, summary);
            details.append(name, company, meta);
            button.append(avatar, details);
            list.appendChild(button);
        });
        wrapper.appendChild(list);
        return wrapper;
    }
}
