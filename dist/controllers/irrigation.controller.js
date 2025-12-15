"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeActiveTask = exports.setActiveTask = exports.getTasks = exports.scheduleTask = exports.startManualIrrigation = exports.getIrrigationStatus = void 0;
const task_schema_1 = require("../schemas/task.schema");
const irrigation_service_1 = require("../services/irrigation.service");
const time_service_1 = require("../services/time.service");
const socket_1 = require("../socket");
const getIrrigationStatus = async (req, res) => {
    try {
        const activeTask = await (0, irrigation_service_1.getOngoingTask)();
        let remainingTimeInMinutes = 0;
        if (activeTask) {
            remainingTimeInMinutes = (0, time_service_1.getRemainingTime)(activeTask);
        }
        res.status(200).json({ remaining: remainingTimeInMinutes });
    }
    catch (error) {
        res.status(400).json({ Error: error.message });
    }
};
exports.getIrrigationStatus = getIrrigationStatus;
const startManualIrrigation = async (req, res) => {
    try {
        const currentTime = (0, time_service_1.getCurrentTime)();
        const body = {
            ...req.body,
            dayOfWeek: currentTime["dayOfWeek"],
            hour: currentTime["hour"],
            minute: currentTime["minute"],
            active: true,
        };
        const manualTask = task_schema_1.TaskSchema.parse(body);
        await (0, irrigation_service_1.startManualWatering)(manualTask);
        res.status(200).json({ message: "Irrigation started" });
    }
    catch (error) {
        res.status(400).json({ Error: error.message });
    }
};
exports.startManualIrrigation = startManualIrrigation;
const scheduleTask = async (req, res) => {
    try {
        const task = task_schema_1.TaskSchema.parse(req.body);
        await (0, irrigation_service_1.registerTask)(task);
        res.status(201).json({ message: "Task scheduled", content: task });
    }
    catch (error) {
        res.status(400).json({ Error: error.message });
    }
};
exports.scheduleTask = scheduleTask;
const getTasks = async (req, res) => {
    try {
        const tasks = await (0, irrigation_service_1.getSchedule)();
        res.status(200).json(tasks);
    }
    catch (error) {
        res.status(400).json({ Error: error.message });
    }
};
exports.getTasks = getTasks;
const setActiveTask = async (req, res) => {
    try {
        const activeTask = task_schema_1.TaskSchema.parse(req.body);
        await (0, irrigation_service_1.setTaskAsActive)(activeTask);
        (0, socket_1.getIO)().emit("status_update", {
            remainingTime: await (0, irrigation_service_1.getTaskRemainingtime)(),
        });
        res.status(201).json({ message: "Task set as active" });
    }
    catch (error) {
        res.status(400).json({ Error: error.message });
    }
};
exports.setActiveTask = setActiveTask;
const removeActiveTask = async (req, res) => {
    try {
        await (0, irrigation_service_1.deleteActiveTask)();
        (0, socket_1.getIO)().emit("status_update", {
            remainingTime: 0,
        });
        res.status(204).send();
    }
    catch (error) {
        console.log(error.message);
        res.status(400).json({ Error: error.message });
    }
};
exports.removeActiveTask = removeActiveTask;
//# sourceMappingURL=irrigation.controller.js.map