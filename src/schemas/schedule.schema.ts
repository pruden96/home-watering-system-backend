import { z } from "zod";

export const scheduleSchema = z.object({
    dayOfWeek: z.number(),
    hour: z.number(),
    minute: z.number(),
    second: z.number(),
    duration: z.number(),
});

export const scheduleESP32Response = z.object({
    message: z.string(),
    content: scheduleSchema,
});

export type ScheduleESP32ResponseModel = z.infer<typeof scheduleESP32Response>;

export type ScheduleModel = z.infer<typeof scheduleSchema>;
