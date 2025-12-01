export const STATUS_ENTRIES = [
    { code: "✓", label: "Рабочий день" },
    { code: "В", label: "Выходной / смена отдыха" },
    { code: "О", label: "Отпуск" },
    { code: "Б", label: "Больничный" },
    { code: "П", label: "Прогул / отсутствие" }
];
export const STATUS_CLASS_MAP = {
    "✓": "calendar-cell--worked",
    "В": "calendar-cell--day-off",
    "О": "calendar-cell--vacation",
    "Б": "calendar-cell--sick",
    "П": "calendar-cell--absence"
};
export const getStatusLabel = (code) => {
    const found = STATUS_ENTRIES.find((entry) => entry.code === code);
    return found ? found.label : "Статус";
};
