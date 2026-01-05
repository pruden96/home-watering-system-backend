import express from "express";
import {
    deleteScheduledTask,
    getIrrigationStatus,
    getTasks,
    scheduleTask,
    setActiveTask,
    startManualIrrigation,
    stopActiveTask,
    updateScheduledTask,
} from "../controllers/irrigation.controller";

export const irrigationRouter = express.Router();

irrigationRouter.get("/status", getIrrigationStatus);
irrigationRouter.get("/schedule", getTasks);

irrigationRouter.post("/status", setActiveTask);
irrigationRouter.post("/schedule", scheduleTask);
irrigationRouter.post("/irrigate", startManualIrrigation);
// Delete from ESP32 is a POST, therefore from React we use POST as well
irrigationRouter.post("/irrigation", stopActiveTask);

irrigationRouter.put("/schedule", updateScheduledTask);

irrigationRouter.delete("/schedule", deleteScheduledTask);
// irrigationRouter.delete("/irrigation", stopActiveTask);
