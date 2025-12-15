"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActiveTaskSchema = exports.ScheduleSchema = exports.ManualTaskSchema = exports.TaskSchema = void 0;
const zod_1 = require("zod");
exports.TaskSchema = zod_1.z.object({
    id: zod_1.z.uuid().optional(),
    dayOfWeek: zod_1.z.number().int().min(0).max(7),
    hour: zod_1.z.number().int().min(0).max(23),
    minute: zod_1.z.number().int().min(0).max(59),
    duration: zod_1.z.number().int().min(1).max(120),
    active: zod_1.z.boolean(),
});
exports.ManualTaskSchema = zod_1.z.object({
    type: zod_1.z.string(),
    hour: zod_1.z.number().int().min(0).max(23),
    minute: zod_1.z.number().int().min(0).max(59),
    duration: zod_1.z.number().int().min(1).max(120),
});
exports.ScheduleSchema = zod_1.z.array(exports.TaskSchema);
exports.ActiveTaskSchema = zod_1.z.union([exports.TaskSchema, exports.ManualTaskSchema]);
//# sourceMappingURL=task.schema.js.map