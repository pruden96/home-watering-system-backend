import { z } from "zod";

export const TaskSchema = z.object({
    id: z.uuid().optional(),
    dayOfWeek: z.array(z.number().int().min(0).max(7)),
    hour: z.number().int().min(0).max(23),
    minute: z.number().int().min(0).max(59),
    duration: z.number().int().min(1).max(120),
    active: z.boolean(),
});

export const ManualTaskSchema = z.object({
    // type: z.string(),
    hour: z.number().int().min(0).max(23),
    minute: z.number().int().min(0).max(59),
    duration: z.number().int().min(1).max(120),
});

export const ScheduleSchema = z.array(TaskSchema);
export const ActiveTaskSchema = z.union([TaskSchema, ManualTaskSchema]);

export type Task = z.infer<typeof TaskSchema>;
export type Schedule = z.infer<typeof ScheduleSchema>;
export type ManualTask = z.infer<typeof ManualTaskSchema>;
export type ActiveTask = z.infer<typeof ActiveTaskSchema>;
