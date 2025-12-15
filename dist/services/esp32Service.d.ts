import { ScheduleModel } from "../models/scheduleModel";
export declare const scheduleTask: (body: ScheduleModel) => Promise<{
    message: string;
    content: {
        dayOfWeek: number;
        hour: number;
        minute: number;
        second: number;
        duration: number;
    };
}>;
//# sourceMappingURL=esp32Service.d.ts.map