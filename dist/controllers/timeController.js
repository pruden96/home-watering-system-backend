"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeController = void 0;
const timeService_1 = require("../services/timeService");
const timeController = (req, res) => {
    const currentTime = (0, timeService_1.getCurrentTime)();
    res.status(200).json(currentTime);
};
exports.timeController = timeController;
//# sourceMappingURL=timeController.js.map