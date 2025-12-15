"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.valveRouter = void 0;
const express_1 = __importDefault(require("express"));
const valveController_1 = require("../controllers/valveController");
exports.valveRouter = express_1.default.Router();
exports.valveRouter.get("/:id", valveController_1.getValve);
// valveRouter.post("/");
//# sourceMappingURL=valvesRoute.js.map