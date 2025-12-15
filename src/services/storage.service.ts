import { Mutex } from "async-mutex";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import type {
    ActiveTask,
    ManualTask,
    Schedule,
    Task,
} from "../schemas/task.schema";
import { ActiveTaskSchema, ScheduleSchema } from "../schemas/task.schema";

const scheduleTasksPath = path.join(
    __dirname,
    "../repositories/ScheduledTasks.json"
);
const activeTaskPath = path.join(__dirname, "../repositories/ActiveTask.json");

const mutex = new Mutex();

const ERROR_CODES: Record<string, string> = {
    ENOENT: "File not found.",
    EACCES: "Permission denied.",
    EISDIR: "Is a directory.",
    ENOSPC: "Not enough space.",
    SyntaxError: "JSON is corrupt.",
    ZodError: "Schema validation failed.",
};

const throwException = (e: any, action: "reading" | "writing"): never => {
    const code: string = e.code || e.name;
    if (!(code in ERROR_CODES)) {
        throw new Error(`Unkown error: ${e.message}`);
    }
    throw new Error(`Error at ${action} the file. ${ERROR_CODES[code]}`);
};

const readFile = async (path: string): Promise<string | undefined> => {
    try {
        const fileContent: string = await fs.promises.readFile(path, "utf8");
        return fileContent;
    } catch (error: any) {
        throwException(error, "reading");
    }
};

const writeFile = async (
    path: string,
    data: Task | Schedule | ManualTask | string
): Promise<void | never> => {
    try {
        await fs.promises.writeFile(
            path,
            data ? JSON.stringify(data, null, 4) : ""
        );
    } catch (error: any) {
        throwException(error, "writing");
    }
};

export const writeData = async (
    fileData: Task | Schedule | ManualTask,
    isScheduled: boolean
): Promise<void> => {
    const path = isScheduled ? scheduleTasksPath : activeTaskPath;
    await writeFile(path, fileData);
};

// Mutex: ON
export const deleteSingleData = async (): Promise<void | never> => {
    const release = await mutex.acquire();
    try {
        await writeFile(activeTaskPath, "");
    } catch (error: any) {
        throw new Error(error.message);
    } finally {
        release();
    }
};

export const getActiveTask = async (): Promise<ActiveTask | null> => {
    const fileContent = await readFile(activeTaskPath);
    if (!fileContent) {
        return null;
    }
    return ActiveTaskSchema.parse(JSON.parse(fileContent));
};

export const getAll = async (): Promise<Schedule> => {
    const fileContent = await readFile(scheduleTasksPath);
    const scheduleTasks: Schedule = fileContent
        ? ScheduleSchema.parse(JSON.parse(fileContent))
        : [];
    return scheduleTasks;
};

// Mutex: ON
export const addTask = async (fileData: Task): Promise<void | never> => {
    const release = await mutex.acquire();
    try {
        const currentData = await getAll();
        const numberOfTasks = currentData.length;
        if (numberOfTasks === 5) {
            throw new Error("Limit of tasks reached.");
        }
        fileData.id = randomUUID();
        currentData.push(fileData);
        await writeData(currentData, true);
    } finally {
        release();
    }
};

// Mutex: ON
export const deleteScheduledTask = async (id: string): Promise<void> => {
    const release = await mutex.acquire();
    try {
        const currentData = await getAll();
        if (!(currentData.length > 0)) {
            throw new Error(
                "Impossible to delete the task. ScheduledTasks.json is empty"
            );
        }
        const index = currentData.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new Error("Invalid ID");
        }
        currentData.splice(index, 1);
        await writeData(currentData, true);
    } finally {
        release();
    }
};

// Mutex: ON
export const updateScheduledTask = async (
    task: Task,
    id: string
): Promise<void | never> => {
    const release = await mutex.acquire();
    try {
        const currentData = await getAll();
        if (!(currentData.length > 0)) {
            throw new Error(
                "Impossible to update the task. ScheduledTasks.json is empty"
            );
        }
        const index = currentData.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new Error("Invalid ID");
        }
        task.id = id;
        currentData[index] = task;
        await writeData(currentData, true);
    } finally {
        release();
    }
};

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
