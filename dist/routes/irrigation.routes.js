"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.irrigationRouter = void 0;
const express_1 = __importDefault(require("express"));
const irrigation_controller_1 = require("../controllers/irrigation.controller");
exports.irrigationRouter = express_1.default.Router();
exports.irrigationRouter.get("/status", irrigation_controller_1.getIrrigationStatus);
exports.irrigationRouter.get("/schedule", irrigation_controller_1.getTasks);
exports.irrigationRouter.post("/status", irrigation_controller_1.setActiveTask);
exports.irrigationRouter.post("/schedule", irrigation_controller_1.scheduleTask);
exports.irrigationRouter.post("/irrigate", irrigation_controller_1.startManualIrrigation);
exports.irrigationRouter.post("/status-delete", irrigation_controller_1.removeActiveTask);
//# sourceMappingURL=irrigation.routes.js.map