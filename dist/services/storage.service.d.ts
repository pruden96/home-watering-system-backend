import type { ActiveTask, ManualTask, Schedule, Task } from "../schemas/task.schema";
export declare const writeData: (fileData: Task | Schedule | ManualTask, isScheduled: boolean) => Promise<void>;
export declare const deleteSingleData: () => Promise<void | never>;
export declare const getActiveTask: () => Promise<ActiveTask | null>;
export declare const getAll: () => Promise<Schedule>;
export declare const addTask: (fileData: Task) => Promise<void | never>;
export declare const deleteScheduledTask: (id: string) => Promise<void>;
export declare const updateScheduledTask: (task: Task, id: string) => Promise<void | never>;
//# sourceMappingURL=storage.service.d.ts.map