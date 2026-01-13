import { Config } from "../config/Config";
import { ESP32ConnectionError } from "../errors/ESP32ConnectionError";
import { Schedule, ScheduleESP32Response } from "../schemas/schedule.schema";

// DEPRECATED. DO NOT USE
export const scheduleTask = async (
    body: Schedule
): Promise<ScheduleESP32Response | never> => {
    const response = await fetch(`${Config.BASE_URL}/schedule`, {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new ESP32ConnectionError(
            "Error at communicating with ESP32",
            response.status
        );
    }

    const data: ScheduleESP32Response = await response.json();
    return data;
};
