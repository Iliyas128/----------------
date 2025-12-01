const monthNameMap = {
    0: "Январь",
    1: "Февраль",
    2: "Март",
    3: "Апрель",
    4: "Май",
    5: "Июнь",
    6: "Июль",
    7: "Август",
    8: "Сентябрь",
    9: "Октябрь",
    10: "Ноябрь",
    11: "Декабрь"
};
export const getMonthLabel = (year, monthIndex) => {
    return `${monthNameMap[monthIndex] ?? ""} ${year}`;
};
export const getDaysInMonth = (year, monthIndex) => {
    return new Date(year, monthIndex + 1, 0).getDate();
};
export const parseMonthKey = (key) => {
    const [yearStr, monthStr] = key.split("-");
    return { year: Number(yearStr), monthIndex: Number(monthStr) - 1 };
};
export const findAttendanceByKey = (records, key) => {
    return records.find((record) => record.key === key);
};
const DEFAULT_MONTH_KEYS = ["2025-10", "2025-11", "2025-12", "2026-01"];
const buildMonthOption = (key) => {
    const { year, monthIndex } = parseMonthKey(key);
    return {
        key,
        label: getMonthLabel(year, monthIndex),
        daysInMonth: getDaysInMonth(year, monthIndex)
    };
};
export const getMonthOptions = (employees) => {
    const map = new Map();
    DEFAULT_MONTH_KEYS.forEach((key) => {
        if (!map.has(key)) {
            map.set(key, buildMonthOption(key));
        }
    });
    employees.forEach((employee) => {
        employee.attendance.forEach((record) => {
            if (!map.has(record.key)) {
                map.set(record.key, {
                    key: record.key,
                    label: record.label,
                    daysInMonth: record.daysInMonth
                });
            }
        });
    });
    return Array.from(map.values()).sort((a, b) => a.key.localeCompare(b.key));
};
const parseSchedulePattern = (schedule) => {
    if (!schedule) {
        return null;
    }
    const match = schedule.replace(/\s+/g, "").match(/^(\d+)\/(\d+)$/);
    if (!match) {
        return null;
    }
    const workDays = Number(match[1]);
    const restDays = Number(match[2]);
    if (!Number.isFinite(workDays) || !Number.isFinite(restDays)) {
        return null;
    }
    if (workDays <= 0 && restDays <= 0) {
        return null;
    }
    return { workDays, restDays };
};
const createEntry = (status) => {
    if (status === "✓") {
        return { status, arrival: "09:00", departure: "18:00" };
    }
    return { status };
};
const applyOverride = (entry, override) => {
    return {
        status: override.status ?? entry.status,
        arrival: override.arrival ?? entry.arrival,
        departure: override.departure ?? entry.departure
    };
};
const buildWeekendBaseline = (year, monthIndex, daysInMonth) => {
    const statuses = {};
    for (let day = 1; day <= daysInMonth; day += 1) {
        const weekday = new Date(year, monthIndex, day).getDay();
        const isWeekend = weekday === 0 || weekday === 6;
        statuses[day] = createEntry(isWeekend ? "В" : "✓");
    }
    return statuses;
};
const buildPatternBaseline = (daysInMonth, workDays, restDays) => {
    const statuses = {};
    const cycle = [];
    for (let i = 0; i < workDays; i += 1) {
        cycle.push("✓");
    }
    for (let i = 0; i < restDays; i += 1) {
        cycle.push("В");
    }
    if (cycle.length === 0) {
        cycle.push("✓");
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
        const index = (day - 1) % cycle.length;
        statuses[day] = createEntry(cycle[index]);
    }
    return statuses;
};
export const buildAttendanceMonth = (year, monthIndex, overrides = {}, schedulePattern) => {
    const daysInMonth = getDaysInMonth(year, monthIndex);
    const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
    const parsedPattern = parseSchedulePattern(schedulePattern);
    const baseline = parsedPattern
        ? buildPatternBaseline(daysInMonth, parsedPattern.workDays, parsedPattern.restDays)
        : buildWeekendBaseline(year, monthIndex, daysInMonth);
    Object.entries(overrides).forEach(([day, override]) => {
        const parsedDay = Number(day);
        if (parsedDay > 0 && parsedDay <= daysInMonth) {
            const target = baseline[parsedDay] ?? createEntry(override.status ?? "✓");
            baseline[parsedDay] = applyOverride(target, override);
        }
    });
    return {
        key,
        label: getMonthLabel(year, monthIndex),
        daysInMonth,
        dayStatuses: baseline
    };
};
