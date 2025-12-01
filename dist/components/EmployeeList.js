import { getInitials } from "../utils/string.js";
export class EmployeeList {
    render({ employees, selectedEmployeeId, onSelect }) {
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
            details.append(name, company);
            button.append(avatar, details);
            list.appendChild(button);
        });
        wrapper.appendChild(list);
        return wrapper;
    }
}
