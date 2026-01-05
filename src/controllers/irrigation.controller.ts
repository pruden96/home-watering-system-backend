import { NextFunction, Request, Response } from "express";
import { TaskSchema, type Task } from "../schemas/task.schema";
import {
    deleteActiveTask,
    deleteTask,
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

export const getIrrigationStatus = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const activeTask = await getOngoingTask();
        let remainingTimeInMinutes = 0;
        if (activeTask) {
            remainingTimeInMinutes = getRemainingTime(activeTask);
        }
        res.status(200).json({ remaining: remainingTimeInMinutes });
    } catch (error) {
        next(error);
    }
};

export const startManualIrrigation = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const currentTime = getCurrentTime();
        const body: Task = {
            // Corregir dayOfWeek is array
            ...req.body,
            dayOfWeek: [currentTime["dayOfWeek"]],
            hour: currentTime["hour"],
            minute: currentTime["minute"],
            active: true,
        };

        const manualTask = TaskSchema.parse(body);
        await startManualWatering(manualTask);
        res.status(200).json({ message: "Irrigation started" });
    } catch (error) {
        next(error);
    }
};

export const scheduleTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const task = TaskSchema.parse(req.body);
        await registerTask(task);
        res.status(201).json({ message: "Task scheduled", content: task });
    } catch (error) {
        next(error);
    }
};

export const updateScheduledTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const task = TaskSchema.parse(req.body);
        await updateTask(task);
        res.status(201).json({ message: "Task updated", content: task });
    } catch (error) {
        next(error);
    }
};

export const getTasks = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const tasks = await getSchedule();
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

export const setActiveTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const activeTask = TaskSchema.parse(req.body);
        await setTaskAsActive(activeTask);
        console.log("Mandando socket...");
        getIO().emit("status_update", {
            remainingTime: await getTaskRemainingtime(),
        });
        res.status(201).json({ message: "Task set as active" });
    } catch (error) {
        next(error);
    }
};

export const stopActiveTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await deleteActiveTask();
        getIO().emit("status_update", {
            remainingTime: 0,
        });
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

export const deleteScheduledTask = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const task = TaskSchema.parse(req.body);
        await deleteTask(task);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
