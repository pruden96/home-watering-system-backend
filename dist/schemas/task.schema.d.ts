import { z } from "zod";
export declare const TaskSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
    dayOfWeek: z.ZodNumber;
    hour: z.ZodNumber;
    minute: z.ZodNumber;
    duration: z.ZodNumber;
    active: z.ZodBoolean;
}, z.core.$strip>;
export declare const ManualTaskSchema: z.ZodObject<{
    type: z.ZodString;
    hour: z.ZodNumber;
    minute: z.ZodNumber;
    duration: z.ZodNumber;
}, z.core.$strip>;
export declare const ScheduleSchema: z.ZodArray<z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
    dayOfWeek: z.ZodNumber;
    hour: z.ZodNumber;
    minute: z.ZodNumber;
    duration: z.ZodNumber;
    active: z.ZodBoolean;
}, z.core.$strip>>;
export declare const ActiveTaskSchema: z.ZodUnion<readonly [z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
    dayOfWeek: z.ZodNumber;
    hour: z.ZodNumber;
    minute: z.ZodNumber;
    duration: z.ZodNumber;
    active: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodString;
    hour: z.ZodNumber;
    minute: z.ZodNumber;
    duration: z.ZodNumber;
}, z.core.$strip>]>;
export type Task = z.infer<typeof TaskSchema>;
export type Schedule = z.infer<typeof ScheduleSchema>;
export type ManualTask = z.infer<typeof ManualTaskSchema>;
export type ActiveTask = z.infer<typeof ActiveTaskSchema>;
//# sourceMappingURL=task.schema.d.ts.map