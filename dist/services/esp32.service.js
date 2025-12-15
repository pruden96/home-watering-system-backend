"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleTask = void 0;
const scheduleTask = async (body) => {
    try {
        const response = await fetch("192.168.3.95/schedule", {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(body),
        });
        const data = await response.json();
        return data;
    }
    catch (error) {
        throw new Error("ESP32 Server cannot be reached");
    }
};
exports.scheduleTask = scheduleTask;
//# sourceMappingURL=esp32.service.js.map