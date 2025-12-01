import { buildAttendanceMonth } from "../utils/calendar.js";
const scheduleAnna = "5/2";
const scheduleIlyas = "2/2";
const scheduleSofia = "1/3";
export const employees = [
    {
        id: "emp-anna",
        name: "Анна Киселева",
        company: "Innova Soft",
        schedule: scheduleAnna,
        monthlySummaries: {
            "2025-10": { workedDays: 22, lateArrivals: 1, absences: 0 },
            "2025-11": { workedDays: 21, lateArrivals: 0, absences: 1 },
            "2025-12": { workedDays: 18, lateArrivals: 2, absences: 1 }
        },
        attendance: [
            buildAttendanceMonth(2025, 9, {
                2: "О",
                3: "О",
                10: "Б",
                18: "П",
                29: "О"
            }, scheduleAnna),
            buildAttendanceMonth(2025, 10, {
                6: "О",
                7: "О",
                15: "Б",
                19: "П",
                28: "О"
            }, scheduleAnna),
            buildAttendanceMonth(2025, 11, {
                5: "О",
                6: "О",
                17: "Б",
                22: "П",
                30: "О"
            }, scheduleAnna)
        ]
    },
    {
        id: "emp-ilya",
        name: "Ильяс Келес",
        company: "Polar Tech",
        schedule: scheduleIlyas,
        monthlySummaries: {
            "2025-10": { workedDays: 16, lateArrivals: 2, absences: 1 },
            "2025-11": { workedDays: 15, lateArrivals: 1, absences: 2 },
            "2025-12": { workedDays: 14, lateArrivals: 1, absences: 1 }
        },
        attendance: [
            buildAttendanceMonth(2025, 9, {
                2: "П",
                3: "П",
                8: "Б",
                20: "О",
                21: "О",
                30: "П"
            }, scheduleIlyas),
            buildAttendanceMonth(2025, 10, {
                1: "О",
                2: "О",
                11: "П",
                12: "П",
                24: "Б",
                25: "Б"
            }, scheduleIlyas),
            buildAttendanceMonth(2025, 11, {
                3: "П",
                4: "П",
                9: "Б",
                18: "О",
                19: "О",
                27: "П"
            }, scheduleIlyas)
        ]
    },
    {
        id: "emp-sofia",
        name: "Арман Мерей",
        company: "Innova Soft",
        schedule: scheduleSofia,
        monthlySummaries: {
            "2025-10": { workedDays: 12, lateArrivals: 0, absences: 0 },
            "2025-11": { workedDays: 11, lateArrivals: 1, absences: 0 },
            "2025-12": { workedDays: 10, lateArrivals: 1, absences: 1 }
        },
        attendance: [
            buildAttendanceMonth(2025, 9, {
                6: "О",
                7: "О",
                8: "О",
                21: "Б",
                22: "Б"
            }, scheduleSofia),
            buildAttendanceMonth(2025, 10, {
                14: "О",
                15: "О",
                16: "О",
                26: "П",
                27: "П"
            }, scheduleSofia),
            buildAttendanceMonth(2025, 11, {
                5: "О",
                6: "О",
                7: "О",
                18: "Б",
                31: "П"
            }, scheduleSofia)
        ]
    }
];
