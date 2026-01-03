import { Request, Response } from "express";
import { TaskSchema } from "../schemas/task.schema";
import {
    deleteActiveTask,
    getOngoingTask,
    getSchedule,
    getTaskRemainingtime,
    registerTask,
    setTaskAsActive,
    startManualWatering,
    updateTask,
} from "../services/irrigation.service";
import { getCurrentTime, getRemainingTime } from "../services/time.service";
import { getIO } from "../socket";

export const getIrrigationStatus = async (req: Request, res: Response) => {
    try {
        const activeTask = await getOngoingTask();
        let remainingTimeInMinutes = 0;
        if (activeTask) {
            remainingTimeInMinutes = getRemainingTime(activeTask);
        }
        res.status(200).json({ remaining: remainingTimeInMinutes });
    } catch (error: any) {
        res.status(400).json({ Error: error.message });
    }
};

export const startManualIrrigation = async (req: Request, res: Response) => {
    try {
        const currentTime = getCurrentTime();
        const body = {
            ...req.body,
            dayOfWeek: currentTime["dayOfWeek"],
            hour: currentTime["hour"],
            minute: currentTime["minute"],
            active: true,
        };

        const manualTask = TaskSchema.parse(body);
        await startManualWatering(manualTask);
        res.status(200).json({ message: "Irrigation started" });
    } catch (error: any) {
        res.status(400).json({ Error: error.message });
    }
};

export const scheduleTask = async (req: Request, res: Response) => {
    try {
        const task = TaskSchema.parse(req.body);
        await registerTask(task);
        res.status(201).json({ message: "Task scheduled", content: task });
    } catch (error: any) {
        res.status(400).json({ Error: error.message });
    }
};

export const updateScheduledTask = async (req: Request, res: Response) => {
    try {
        const task = TaskSchema.parse(req.body);
        await updateTask(task);
        res.status(201).json({ message: "Task updated", content: task });
    } catch (error: any) {
        res.status(400).json({ Error: error.message });
    }
};

export const getTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await getSchedule();
        res.status(200).json(tasks);
    } catch (error: any) {
        res.status(400).json({ Error: error.message });
    }
};

export const setActiveTask = async (req: Request, res: Response) => {
    try {
        const activeTask = TaskSchema.parse(req.body);
        await setTaskAsActive(activeTask);
        getIO().emit("status_update", {
            remainingTime: await getTaskRemainingtime(),
        });
        res.status(201).json({ message: "Task set as active" });
    } catch (error: any) {
        res.status(400).json({ Error: error.message });
    }
};

export const removeActiveTask = async (req: Request, res: Response) => {
    try {
        await deleteActiveTask();
        getIO().emit("status_update", {
            remainingTime: 0,
        });
        res.status(204).send();
    } catch (error: any) {
        console.log(error.message);
        res.status(400).json({ Error: error.message });
    }
};
