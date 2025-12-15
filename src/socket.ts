import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import { getTaskRemainingtime } from "./services/irrigation.service";

let io: Server;

export const initSocket = (httpServer: HttpServer): void => {
    io = new Server(httpServer, {
        cors: {
            origin: "*", // O la URL de tu frontend React
            methods: ["GET", "POST"],
        },
    });

    io.on("connection", async (socket: Socket) => {
        console.log("Cliente conectado:", socket.id);

        // Aquí puedes escuchar eventos que envíe el cliente si fuera necesario
        // socket.on('ping', () => ...);

        // IMPORTANTE: Al conectarse, enviarle el estado actual
        // (Necesitarás una forma de saber si hay un riego activo globalmente)
        // socket.emit('status_update', ...);
        try {
            socket.emit("status_update", {
                remainingTime: await getTaskRemainingtime(),
            });
        } catch (error) {
            console.error("Error enviando estado inicial:", error);
            // En caso de error, enviamos estado 'seguro' (apagado)
            socket.emit("status_update", { remainingTime: 0 });
        }
    });
};

export const getIO = (): Server => {
    if (!io) {
        throw new Error("Socket.io no ha sido inicializado!");
    }
    return io;
};
