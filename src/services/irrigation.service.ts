import type {
    ActiveTask,
    ManualTask,
    Schedule,
    Task,
} from "../schemas/task.schema";
import {
    addTask,
    deleteScheduledTask,
    deleteSingleData,
    getActiveTask,
    getAll,
    updateScheduledTask,
    writeData,
} from "./storage.service";
import { getRemainingTime } from "./time.service";

// ----- UTILS -----
const sendPOSTRequest = async (
    body: Task | Schedule | ManualTask | { stopped: boolean },
    endpoint: string
): Promise<void | never> => {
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
    } catch (error: any) {
        if (error.name === "AbortError") {
            throw new Error("Fetch request timed out.");
        } else {
            throw new Error("Error connecting with ESP32");
        }
    } finally {
        // Clear the timeout to prevent it from firing if the fetch completes successfully
        clearTimeout(timeoutId);
    }
};

const idValidationWrapper = async (
    task: Task,
    coreOperation: (id: string) => Promise<void>
): Promise<void | never> => {
    const id = task.id;
    if (typeof id === "string") {
        await coreOperation(id);
        syncSchedule();
        // try {
        //     syncSchedule(); // Estoy eliminando el await
        // } catch (error) {
        //     console.error("ESP32 sync failed:", (error as Error).message);
        //     // NO relanzar el error
        // }
    } else {
        throw new Error("Invalid Task ID");
    }
};
// <------- END ------->

// ----- GENERAL -----
// Retrieve active task
export const getOngoingTask = async (): Promise<ActiveTask | null> => {
    return await getActiveTask();
};

export const getTaskRemainingtime = async (): Promise<number | never> => {
    try {
        let remainingTimeInMinutes = 0;
        const activeTask = await getOngoingTask();
        if (activeTask) {
            remainingTimeInMinutes = getRemainingTime(activeTask);
        }
        return remainingTimeInMinutes;
    } catch (error) {
        throw new Error("Error retrieving the remaining time");
    }
};

export const setTaskAsActive = async (
    task: Task | ManualTask
): Promise<void> => {
    await writeData(task, false);
};
// <------- END ------->

// ----- AUTOMATIC IRRIGATION -----
// Sync schdelue between server and ESP32
const syncSchedule = async (): Promise<void> => {
    const schedule = await getAll();
    try {
        await sendPOSTRequest(schedule, "/schedule"); // Estoy eliminando el await
    } catch (error) {
        console.error("ESP32 sync failed:", (error as Error).message);
    }
    // sendPOSTRequest(schedule, "/schedule"); // Estoy eliminando el await
};

// Create scheduled tassk
export const registerTask = async (task: Task): Promise<void> => {
    await addTask(task);
    // try {
    //     syncSchedule(); // Estoy eliminando el await
    // } catch (error) {
    //     console.error("ESP32 sync failed:", (error as Error).message);
    //     // NO relanzar el error
    // }
    syncSchedule();
};

// Retrieve schedule
export const getSchedule = async (): Promise<Schedule> => {
    const schedule = await getAll();
    return schedule;
};

// Update scheduled task
export const updateTask = async (task: Task): Promise<void | never> => {
    await idValidationWrapper(task, (id) => updateScheduledTask(task, id));
};

// Delete scheduled task
export const deleteTask = async (task: Task): Promise<void> => {
    await idValidationWrapper(task, (id) => deleteScheduledTask(id));
};
// <------- END ------->

// ----- MANUAL IRRIGATION -----
// Delete active task
export const deleteActiveTask = async (): Promise<void> => {
    await deleteSingleData();
    try {
        await sendPOSTRequest({ stopped: true }, "/stop");
        console.log("Enviando post stop");
    } catch (error) {
        console.error("ESP32 sync failed:", (error as Error).message);
    }
};

export const startManualWatering = async (task: Task): Promise<void> => {
    try {
        await sendPOSTRequest(task, "/irrigate");
    } catch (error) {
        console.error("ESP32 sync failed:", (error as Error).message);
    }
    // await setTaskAsActive(task);
};
// <------- END ------->
