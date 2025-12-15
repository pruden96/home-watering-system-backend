"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const morgan_1 = __importDefault(require("morgan"));
const irrigation_routes_1 = require("./routes/irrigation.routes");
const time_routes_1 = require("./routes/time.routes");
const valvesRoute_1 = require("./routes/valvesRoute");
const socket_1 = require("./socket");
dotenv_1.default.config({ path: "./src/config/config.env" });
const app = (0, express_1.default)();
const httpServer = (0, http_1.createServer)(app);
app.use((0, cors_1.default)());
app.use((0, morgan_1.default)("tiny"));
app.use(express_1.default.json());
(0, socket_1.initSocket)(httpServer);
app.use("/api/valve", valvesRoute_1.valveRouter);
app.use("/api", time_routes_1.timeRouter);
app.use("/api/control", irrigation_routes_1.irrigationRouter);
const PORT = process.env.PORT;
httpServer.listen(PORT || 3000, () => {
    console.log(`Server listen on port: ${PORT}`);
});
//# sourceMappingURL=index.js.map