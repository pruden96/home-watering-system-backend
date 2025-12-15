import { Request, Response } from "express";
import { ScheduleModel, scheduleSchema } from "../schemas/schedule.schema";
import { scheduleTask } from "../services/esp32.service";

export const getValve = async (req: Request, res: Response): Promise<void> => {
    const valveId = Number(req.params.id);
    const response: {
        id: Number;
        message: string;
    } = {
        id: valveId,
        message: "Hello from Express.js",
    };
    res.status(200).json(response);
};

export const scheduleValve = async (req: Request, res: Response) => {
    const body: ScheduleModel = req.body;
    const result = scheduleSchema.safeParse(body);
    if (!result.success) {
        res.status(400).json(result.error);
        return;
    }
    // TODO: Post request to ESP32 and pass the data

    try {
        const response = await scheduleTask(body);
        res.status(200).json({
            message: response.message,
            content: response.content,
        });
    } catch (error) {
        res.status(400).json(error);
        return;
    }
};
