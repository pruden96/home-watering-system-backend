"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeRouter = void 0;
const express_1 = __importDefault(require("express"));
const timeController_1 = require("../controllers/timeController");
exports.timeRouter = express_1.default.Router();
exports.timeRouter.get("/get-time", timeController_1.timeController);
//# sourceMappingURL=timeRoute.js.map