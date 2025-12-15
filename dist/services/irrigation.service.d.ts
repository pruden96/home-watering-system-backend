import type { ActiveTask, ManualTask, Schedule, Task } from "../schemas/task.schema";
export declare const getOngoingTask: () => Promise<ActiveTask | null>;
export declare const getTaskRemainingtime: () => Promise<number | never>;
export declare const setTaskAsActive: (task: Task | ManualTask) => Promise<void>;
export declare const registerTask: (task: Task) => Promise<void>;
export declare const getSchedule: () => Promise<Schedule>;
export declare const updateTask: (task: Task) => Promise<void | never>;
export declare const deleteTask: (task: Task) => Promise<void>;
export declare const deleteActiveTask: () => Promise<void>;
export declare const startManualWatering: (task: Task) => Promise<void>;
//# sourceMappingURL=irrigation.service.d.ts.map