import {
    ScheduleESP32ResponseModel,
    ScheduleModel,
} from "../schemas/schedule.schema";

export const scheduleTask = async (
    body: ScheduleModel
): Promise<ScheduleESP32ResponseModel | never> => {
    try {
        const response = await fetch("192.168.3.95/schedule", {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(body),
        });
        const data: ScheduleESP32ResponseModel = await response.json();
        return data;
    } catch (error) {
        throw new Error("ESP32 Server cannot be reached");
    }
};
