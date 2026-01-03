import express from "express";
import {
    getIrrigationStatus,
    getTasks,
    removeActiveTask,
    scheduleTask,
    setActiveTask,
    startManualIrrigation,
    updateScheduledTask,
} from "../controllers/irrigation.controller";

export const irrigationRouter = express.Router();

irrigationRouter.get("/status", getIrrigationStatus);
irrigationRouter.get("/schedule", getTasks);

irrigationRouter.post("/status", setActiveTask);
irrigationRouter.post("/schedule", scheduleTask);
irrigationRouter.post("/irrigate", startManualIrrigation);

irrigationRouter.put("/schedule", updateScheduledTask);

irrigationRouter.delete("/schedule", removeActiveTask);
