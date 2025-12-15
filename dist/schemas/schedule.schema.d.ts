import { z } from "zod";
export declare const scheduleSchema: z.ZodObject<{
    dayOfWeek: z.ZodNumber;
    hour: z.ZodNumber;
    minute: z.ZodNumber;
    second: z.ZodNumber;
    duration: z.ZodNumber;
}, z.core.$strip>;
export declare const scheduleESP32Response: z.ZodObject<{
    message: z.ZodString;
    content: z.ZodObject<{
        dayOfWeek: z.ZodNumber;
        hour: z.ZodNumber;
        minute: z.ZodNumber;
        second: z.ZodNumber;
        duration: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ScheduleESP32ResponseModel = z.infer<typeof scheduleESP32Response>;
export type ScheduleModel = z.infer<typeof scheduleSchema>;
//# sourceMappingURL=schedule.schema.d.ts.map