"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleValve = exports.getValve = void 0;
const schedule_schema_1 = require("../schemas/schedule.schema");
const esp32_service_1 = require("../services/esp32.service");
const getValve = async (req, res) => {
    const valveId = Number(req.params.id);
    const response = {
        id: valveId,
        message: "Hello from Express.js",
    };
    res.status(200).json(response);
};
exports.getValve = getValve;
const scheduleValve = async (req, res) => {
    const body = req.body;
    const result = schedule_schema_1.scheduleSchema.safeParse(body);
    if (!result.success) {
        res.status(400).json(result.error);
        return;
    }
    // TODO: Post request to ESP32 and pass the data
    try {
        const response = await (0, esp32_service_1.scheduleTask)(body);
        res.status(200).json({
            message: response.message,
            content: response.content,
        });
    }
    catch (error) {
        res.status(400).json(error);
        return;
    }
};
exports.scheduleValve = scheduleValve;
//# sourceMappingURL=valveController.js.map