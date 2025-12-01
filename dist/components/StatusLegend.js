import { STATUS_ENTRIES } from "../constants/statuses.js";
export class StatusLegend {
    render() {
        const container = document.createElement("div");
        container.className = "status-legend";
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "status-legend__toggle";
        toggle.textContent = "Помощь"; //легенда
        toggle.setAttribute("aria-expanded", "false");
        const panel = document.createElement("div");
        panel.className = "status-legend__panel";
        panel.hidden = true;
        const list = document.createElement("ul");
        list.className = "status-legend__list";
        STATUS_ENTRIES.forEach((entry) => {
            const item = document.createElement("li");
            item.className = "status-legend__item";
            const badge = document.createElement("span");
            badge.className = `status-legend__badge status-legend__badge--${entry.code}`;
            badge.textContent = entry.code;
            const label = document.createElement("span");
            label.className = "status-legend__label";
            label.textContent = entry.label;
            item.append(badge, label);
            list.appendChild(item);
        });
        panel.appendChild(list);
        container.append(toggle, panel);
        toggle.addEventListener("click", () => {
            const isOpen = panel.hidden;
            panel.hidden = !isOpen;
            toggle.setAttribute("aria-expanded", String(isOpen));
        });
        return container;
    }
}
