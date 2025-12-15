"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentTime = void 0;
const getCurrentTime = () => {
    const date = new Date();
    const dateStringGMT4 = date.toLocaleString("en-US", {
        timeZone: "America/La_Paz", // Esta zona es GMT-4:00
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        weekday: "short",
        hour12: false, // Importante para formato 24h
    });
    const dayNameShort = dateStringGMT4.split(",")[0]?.trim();
    const formattedDate = dateStringGMT4
        .replace(/,/g, "")
        .replace(/ /g, "/")
        .replace(/:/g, "/")
        .split("/");
    const dayOfWeekMap = {
        Sun: 0,
        Mon: 1,
        Tues: 2,
        Wed: 3,
        Thurs: 4,
        Fri: 5,
        Sat: 6,
    };
    const dayIndex = dayOfWeekMap[dayNameShort];
    const currentTime = {
        year: Number(formattedDate[3]),
        month: Number(formattedDate[1]),
        day: Number(formattedDate[2]),
        dayOfWeek: dayIndex,
        hour: Number(formattedDate[4]),
        minute: Number(formattedDate[5]),
        second: Number(formattedDate[6]),
    };
    return currentTime;
};
exports.getCurrentTime = getCurrentTime;
//# sourceMappingURL=timeService.js.map