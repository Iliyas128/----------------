import { buildAttendanceMonth } from "../utils/calendar.js";
const scheduleAnna = "5/2";
const scheduleIlyas = "2/2";
const scheduleArman = "1/3";
const scheduleMaria = "4/2";
const scheduleOleg = "6/1";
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
                2: { status: "О" },
                3: { status: "О" },
                10: { status: "Б" },
                12: { arrival: "10:15", departure: "19:10" },
                18: { status: "П" },
                29: { status: "О" }
            }, scheduleAnna),
            buildAttendanceMonth(2025, 10, {
                4: { arrival: "10:05", departure: "19:05" },
                6: { status: "О" },
                7: { status: "О" },
                15: { status: "Б" },
                19: { status: "П" },
                28: { status: "О" }
            }, scheduleAnna),
            buildAttendanceMonth(2025, 11, {
                5: { status: "О" },
                6: { status: "О" },
                9: { arrival: "09:50", departure: "18:40" },
                17: { status: "Б" },
                22: { status: "П" },
                30: { status: "О" }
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
                1: { arrival: "08:40", departure: "17:30" },
                2: { status: "П" },
                3: { status: "П" },
                8: { status: "Б" },
                20: { status: "О" },
                21: { status: "О" },
                30: { status: "П" }
            }, scheduleIlyas),
            buildAttendanceMonth(2025, 10, {
                1: { status: "О" },
                2: { status: "О" },
                5: { arrival: "11:10", departure: "20:00" },
                11: { status: "П" },
                12: { status: "П" },
                24: { status: "Б" },
                25: { status: "Б" }
            }, scheduleIlyas),
            buildAttendanceMonth(2025, 11, {
                3: { status: "П" },
                4: { status: "П" },
                9: { status: "Б" },
                18: { status: "О" },
                19: { status: "О" },
                27: { status: "П" }
            }, scheduleIlyas)
        ]
    },
    {
        id: "emp-sofia",
        name: "Арман Мерей",
        company: "Innova Soft",
        schedule: scheduleArman,
        monthlySummaries: {
            "2025-10": { workedDays: 12, lateArrivals: 0, absences: 0 },
            "2025-11": { workedDays: 11, lateArrivals: 1, absences: 0 },
            "2025-12": { workedDays: 10, lateArrivals: 1, absences: 1 }
        },
        attendance: [
            buildAttendanceMonth(2025, 9, {
                6: { status: "О" },
                7: { status: "О" },
                8: { status: "О" },
                12: { arrival: "08:30", departure: "17:00" },
                21: { status: "Б" },
                22: { status: "Б" }
            }, scheduleArman),
            buildAttendanceMonth(2025, 10, {
                14: { status: "О" },
                15: { status: "О" },
                16: { status: "О" },
                20: { arrival: "09:30", departure: "18:00" },
                26: { status: "П" },
                27: { status: "П" }
            }, scheduleArman),
            buildAttendanceMonth(2025, 11, {
                5: { status: "О" },
                6: { status: "О" },
                7: { status: "О" },
                18: { status: "Б" },
                24: { arrival: "10:10", departure: "19:00" },
                31: { status: "П" }
            }, scheduleArman)
        ]
    },
    {
        id: "emp-maria",
        name: "Мария Жао",
        company: "Nordic Systems",
        schedule: scheduleMaria,
        monthlySummaries: {
            "2025-10": { workedDays: 19, lateArrivals: 1, absences: 0 },
            "2025-11": { workedDays: 20, lateArrivals: 0, absences: 0 },
            "2025-12": { workedDays: 21, lateArrivals: 1, absences: 0 }
        },
        attendance: [
            buildAttendanceMonth(2025, 9, {
                4: { arrival: "09:45", departure: "18:30" },
                11: { status: "О" },
                12: { status: "О" },
                19: { status: "Б" }
            }, scheduleMaria),
            buildAttendanceMonth(2025, 10, {
                3: { arrival: "10:20", departure: "19:15" },
                8: { status: "О" },
                9: { status: "О" },
                25: { status: "Б" }
            }, scheduleMaria),
            buildAttendanceMonth(2025, 11, {
                1: { status: "О" },
                2: { status: "О" },
                14: { arrival: "09:40", departure: "18:10" },
                27: { status: "О" },
                28: { status: "О" }
            }, scheduleMaria)
        ]
    },
    {
        id: "emp-oleg",
        name: "Олег Норкин",
        company: "Polar Tech",
        schedule: scheduleOleg,
        monthlySummaries: {
            "2025-10": { workedDays: 24, lateArrivals: 2, absences: 1 },
            "2025-11": { workedDays: 23, lateArrivals: 1, absences: 1 },
            "2025-12": { workedDays: 25, lateArrivals: 1, absences: 0 }
        },
        attendance: [
            buildAttendanceMonth(2025, 9, {
                5: { arrival: "08:20", departure: "17:00" },
                9: { status: "П" },
                13: { status: "Б" },
                17: { status: "О" },
                18: { status: "О" }
            }, scheduleOleg),
            buildAttendanceMonth(2025, 10, {
                2: { status: "П" },
                6: { arrival: "10:00", departure: "19:00" },
                15: { status: "О" },
                16: { status: "О" },
                29: { status: "Б" }
            }, scheduleOleg),
            buildAttendanceMonth(2025, 11, {
                7: { status: "П" },
                11: { arrival: "09:10", departure: "18:05" },
                19: { status: "Б" },
                23: { status: "О" },
                24: { status: "О" }
            }, scheduleOleg)
        ]
    }
];
