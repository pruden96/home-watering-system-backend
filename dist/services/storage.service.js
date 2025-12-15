"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateScheduledTask = exports.deleteScheduledTask = exports.addTask = exports.getAll = exports.getActiveTask = exports.deleteSingleData = exports.writeData = void 0;
const async_mutex_1 = require("async-mutex");
const crypto_1 = require("crypto");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const task_schema_1 = require("../schemas/task.schema");
const scheduleTasksPath = path_1.default.join(__dirname, "../repositories/ScheduledTasks.json");
const activeTaskPath = path_1.default.join(__dirname, "../repositories/ActiveTask.json");
const mutex = new async_mutex_1.Mutex();
const ERROR_CODES = {
    ENOENT: "File not found.",
    EACCES: "Permission denied.",
    EISDIR: "Is a directory.",
    ENOSPC: "Not enough space.",
    SyntaxError: "JSON is corrupt.",
    ZodError: "Schema validation failed.",
};
const throwException = (e, action) => {
    const code = e.code || e.name;
    if (!(code in ERROR_CODES)) {
        throw new Error(`Unkown error: ${e.message}`);
    }
    throw new Error(`Error at ${action} the file. ${ERROR_CODES[code]}`);
};
const readFile = async (path) => {
    try {
        const fileContent = await fs_1.default.promises.readFile(path, "utf8");
        return fileContent;
    }
    catch (error) {
        throwException(error, "reading");
    }
};
const writeFile = async (path, data) => {
    try {
        await fs_1.default.promises.writeFile(path, data ? JSON.stringify(data, null, 4) : "");
    }
    catch (error) {
        throwException(error, "writing");
    }
};
const writeData = async (fileData, isScheduled) => {
    const path = isScheduled ? scheduleTasksPath : activeTaskPath;
    await writeFile(path, fileData);
};
exports.writeData = writeData;
// Mutex: ON
const deleteSingleData = async () => {
    const release = await mutex.acquire();
    try {
        await writeFile(activeTaskPath, "");
    }
    catch (error) {
        throw new Error(error.message);
    }
    finally {
        release();
    }
};
exports.deleteSingleData = deleteSingleData;
const getActiveTask = async () => {
    const fileContent = await readFile(activeTaskPath);
    if (!fileContent) {
        return null;
    }
    return task_schema_1.ActiveTaskSchema.parse(JSON.parse(fileContent));
};
exports.getActiveTask = getActiveTask;
const getAll = async () => {
    const fileContent = await readFile(scheduleTasksPath);
    const scheduleTasks = fileContent
        ? task_schema_1.ScheduleSchema.parse(JSON.parse(fileContent))
        : [];
    return scheduleTasks;
};
exports.getAll = getAll;
// Mutex: ON
const addTask = async (fileData) => {
    const release = await mutex.acquire();
    try {
        const currentData = await (0, exports.getAll)();
        const numberOfTasks = currentData.length;
        if (numberOfTasks === 5) {
            throw new Error("Limit of tasks reached.");
        }
        fileData.id = (0, crypto_1.randomUUID)();
        currentData.push(fileData);
        await (0, exports.writeData)(currentData, true);
    }
    finally {
        release();
    }
};
exports.addTask = addTask;
// Mutex: ON
const deleteScheduledTask = async (id) => {
    const release = await mutex.acquire();
    try {
        const currentData = await (0, exports.getAll)();
        if (!(currentData.length > 0)) {
            throw new Error("Impossible to delete the task. ScheduledTasks.json is empty");
        }
        const index = currentData.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new Error("Invalid ID");
        }
        currentData.splice(index, 1);
        await (0, exports.writeData)(currentData, true);
    }
    finally {
        release();
    }
};
exports.deleteScheduledTask = deleteScheduledTask;
// Mutex: ON
const updateScheduledTask = async (task, id) => {
    const release = await mutex.acquire();
    try {
        const currentData = await (0, exports.getAll)();
        if (!(currentData.length > 0)) {
            throw new Error("Impossible to update the task. ScheduledTasks.json is empty");
        }
        const index = currentData.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new Error("Invalid ID");
        }
        task.id = id;
        currentData[index] = task;
        await (0, exports.writeData)(currentData, true);
    }
    finally {
        release();
    }
};
exports.updateScheduledTask = updateScheduledTask;
// (async () => {
//     const task: Task = {
//         dayOfWeek: 1,
//         hour: 13,
//         minute: 15,
//         duration: 8,
//         active: true,
//     };
//     console.log(await getActiveTask());
// })();
//# sourceMappingURL=storage.service.js.map