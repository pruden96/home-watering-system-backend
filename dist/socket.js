"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIO = exports.initSocket = void 0;
const socket_io_1 = require("socket.io");
const irrigation_service_1 = require("./services/irrigation.service");
let io;
const initSocket = (httpServer) => {
    io = new socket_io_1.Server(httpServer, {
        cors: {
            origin: "*", // O la URL de tu frontend React
            methods: ["GET", "POST"],
        },
    });
    io.on("connection", async (socket) => {
        console.log("Cliente conectado:", socket.id);
        // Aquí puedes escuchar eventos que envíe el cliente si fuera necesario
        // socket.on('ping', () => ...);
        // IMPORTANTE: Al conectarse, enviarle el estado actual
        // (Necesitarás una forma de saber si hay un riego activo globalmente)
        // socket.emit('status_update', ...);
        try {
            socket.emit("status_update", {
                remainingTime: await (0, irrigation_service_1.getTaskRemainingtime)(),
            });
        }
        catch (error) {
            console.error("Error enviando estado inicial:", error);
            // En caso de error, enviamos estado 'seguro' (apagado)
            socket.emit("status_update", { remainingTime: 0 });
        }
    });
};
exports.initSocket = initSocket;
const getIO = () => {
    if (!io) {
        throw new Error("Socket.io no ha sido inicializado!");
    }
    return io;
};
exports.getIO = getIO;
//# sourceMappingURL=socket.js.map