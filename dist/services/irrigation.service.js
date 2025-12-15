"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startManualWatering = exports.deleteActiveTask = exports.deleteTask = exports.updateTask = exports.getSchedule = exports.registerTask = exports.setTaskAsActive = exports.getTaskRemainingtime = exports.getOngoingTask = void 0;
const storage_service_1 = require("./storage.service");
const time_service_1 = require("./time.service");
// ----- UTILS -----
const sendPOSTRequest = async (body, endpoint) => {
    const controller = new AbortController();
    const timeoutDuration = 3000; // 3 seconds
    const timeoutId = setTimeout(() => controller.abort(), timeoutDuration);
    const url = `http://192.168.3.95:80${endpoint}`;
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(body),
            signal: controller.signal,
        });
    }
    catch (error) {
        if (error.name === "AbortError") {
            throw new Error("Fetch request timed out.");
        }
        else {
            throw new Error("Error connecting with ESP32");
        }
    }
    finally {
        // Clear the timeout to prevent it from firing if the fetch completes successfully
        clearTimeout(timeoutId);
    }
};
const idValidationWrapper = async (task, coreOperation) => {
    const id = task.id;
    if (typeof id === "string") {
        await coreOperation(id);
        await syncSchedule();
    }
    else {
        throw new Error("Invalid Task ID");
    }
};
// <------- END ------->
// ----- GENERAL -----
// Retrieve active task
const getOngoingTask = async () => {
    return await (0, storage_service_1.getActiveTask)();
};
exports.getOngoingTask = getOngoingTask;
const getTaskRemainingtime = async () => {
    try {
        let remainingTimeInMinutes = 0;
        const activeTask = await (0, exports.getOngoingTask)();
        if (activeTask) {
            remainingTimeInMinutes = (0, time_service_1.getRemainingTime)(activeTask);
        }
        return remainingTimeInMinutes;
    }
    catch (error) {
        throw new Error("Error retrieving the remaining time");
    }
};
exports.getTaskRemainingtime = getTaskRemainingtime;
const setTaskAsActive = async (task) => {
    await (0, storage_service_1.writeData)(task, false);
};
exports.setTaskAsActive = setTaskAsActive;
// <------- END ------->
// ----- AUTOMATIC IRRIGATION -----
// Sync schdelue between server and ESP32
const syncSchedule = async () => {
    const schedule = await (0, storage_service_1.getAll)();
    await sendPOSTRequest(schedule, "/schedule");
};
// Create scheduled tassk
const registerTask = async (task) => {
    await (0, storage_service_1.addTask)(task);
    await syncSchedule();
};
exports.registerTask = registerTask;
// Retrieve schedule
const getSchedule = async () => {
    const schedule = await (0, storage_service_1.getAll)();
    return schedule;
};
exports.getSchedule = getSchedule;
// Update scheduled task
const updateTask = async (task) => {
    await idValidationWrapper(task, (id) => (0, storage_service_1.updateScheduledTask)(task, id));
};
exports.updateTask = updateTask;
// Delete scheduled task
const deleteTask = async (task) => {
    await idValidationWrapper(task, (id) => (0, storage_service_1.deleteScheduledTask)(id));
};
exports.deleteTask = deleteTask;
// <------- END ------->
// ----- MANUAL IRRIGATION -----
// Delete active task
const deleteActiveTask = async () => {
    await (0, storage_service_1.deleteSingleData)();
};
exports.deleteActiveTask = deleteActiveTask;
const startManualWatering = async (task) => {
    await sendPOSTRequest(task, "/irrigate");
    // await setTaskAsActive(task);
};
exports.startManualWatering = startManualWatering;
// <------- END ------->
//# sourceMappingURL=irrigation.service.js.map