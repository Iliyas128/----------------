import type { MonthlySummary } from "../types";

export interface MonthlySummaryProps {
  summary: MonthlySummary | undefined;
}

interface SummaryRow {
  label: string;
  key: keyof MonthlySummary;
}

const summaryRows: SummaryRow[] = [
  { label: "Отработано дней", key: "workedDays" },
  { label: "Опозданий", key: "lateArrivals" },
  { label: "Прогулов", key: "absences" }
];

export class MonthlySummaryColumn {
  public render({ summary }: MonthlySummaryProps): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "summary-card";

    const title = document.createElement("h3");
    title.textContent = "Итоги месяца";
    title.className = "summary-card__title";
    wrapper.appendChild(title);

    const resolvedSummary =
      summary ?? ({ workedDays: 0, lateArrivals: 0, absences: 0 } satisfies MonthlySummary);

    const maxValue = Math.max(
      resolvedSummary.workedDays,
      resolvedSummary.lateArrivals,
      resolvedSummary.absences,
      1
    );

    summaryRows.forEach(({ label, key }) => {
      const row = document.createElement("div");
      row.className = "summary-card__row";

      const labelSpan = document.createElement("span");
      labelSpan.textContent = label;

      const valueSpan = document.createElement("span");
      valueSpan.className = "summary-card__value";
      valueSpan.textContent = String(resolvedSummary[key]);

      row.append(labelSpan, valueSpan);

      const chart = document.createElement("div");
      chart.className = "summary-card__chart";

      const fill = document.createElement("div");
      fill.className = "summary-card__chart-fill";
      fill.style.width = `${(resolvedSummary[key] / maxValue) * 100}%`;

      chart.appendChild(fill);
      wrapper.append(row, chart);
    });

    return wrapper;
  }
}

