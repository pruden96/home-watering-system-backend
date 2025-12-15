import { Schedule, ScheduleESP32Response } from "../schemas/schedule.schema";

export const scheduleTask = async (
    body: Schedule
): Promise<ScheduleESP32Response | never> => {
    try {
        const response = await fetch("192.168.3.95/schedule", {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(body),
        });
        const data: ScheduleESP32Response = await response.json();
        return data;
    } catch (error) {
        throw new Error("ESP32 Server cannot be reached");
    }
};
