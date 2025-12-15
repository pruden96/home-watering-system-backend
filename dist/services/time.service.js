"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRemainingTime = exports.getCurrentTime = void 0;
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
        Tue: 2,
        Wed: 3,
        Thu: 4,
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
    console.log(dayNameShort);
    return currentTime;
};
exports.getCurrentTime = getCurrentTime;
const getRemainingTime = (task) => {
    const now = new Date();
    // 1. Establecer la hora de inicio de la tarea para el día de HOY
    const startTime = new Date(now.getTime());
    startTime.setHours(task.hour, task.minute, 0, 0); // H:M:0:0
    // 2. Establecer la hora de finalización
    // Clona la hora de inicio y añade la duración
    const endTime = new Date(startTime.getTime());
    endTime.setMinutes(startTime.getMinutes() + task.duration);
    // 3. Comprobar si la tarea está actualmente en curso
    // No está en curso si 'now' es ANTES del inicio O DESPUÉS del final
    if (now.getTime() < startTime.getTime() ||
        now.getTime() > endTime.getTime()) {
        return 0;
    }
    // 4. Si la tarea está activa, calcular la diferencia
    const diffInMs = endTime.getTime() - now.getTime();
    // 5. Convertir milisegundos a minutos y redondear hacia arriba
    // (Si quedan 30 segundos, se considera 1 minuto restante)
    return Math.ceil(diffInMs / (1000 * 60));
};
exports.getRemainingTime = getRemainingTime;
//# sourceMappingURL=time.service.js.map