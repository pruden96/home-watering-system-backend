"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleESP32Response = exports.scheduleSchema = void 0;
const zod_1 = require("zod");
exports.scheduleSchema = zod_1.z.object({
    dayOfWeek: zod_1.z.number(),
    hour: zod_1.z.number(),
    minute: zod_1.z.number(),
    second: zod_1.z.number(),
    duration: zod_1.z.number(),
});
exports.scheduleESP32Response = zod_1.z.object({
    message: zod_1.z.string(),
    content: exports.scheduleSchema,
});
//# sourceMappingURL=schedule.schema.js.map