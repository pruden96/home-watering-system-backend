"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeController = void 0;
const time_service_1 = require("../services/time.service");
const timeController = (req, res) => {
    const currentTime = (0, time_service_1.getCurrentTime)();
    res.status(200).json(currentTime);
};
exports.timeController = timeController;
//# sourceMappingURL=time.controller.js.map