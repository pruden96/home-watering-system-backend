import { ActiveTask } from "../schemas/task.schema";
export declare const getCurrentTime: () => {
    year: number;
    month: number;
    day: number;
    dayOfWeek: number | undefined;
    hour: number;
    minute: number;
    second: number;
};
export declare const getRemainingTime: (task: ActiveTask) => number;
//# sourceMappingURL=time.service.d.ts.map