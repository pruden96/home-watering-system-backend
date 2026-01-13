import cors from "cors";
import express from "express";
import { createServer } from "http";
import morgan from "morgan";
import { Config } from "./config/Config";
import { irrigationRouter } from "./routes/irrigation.routes";
import { timeRouter } from "./routes/time.routes";
import { initSocket } from "./socket";

const app = express();

const httpServer = createServer(app);

app.use(cors());
app.use(morgan("tiny"));
app.use(express.json());

initSocket(httpServer);

app.use("/api", timeRouter);
app.use("/api/control", irrigationRouter);

const PORT =
    typeof Config.PORT === "string" ? parseInt(Config.PORT) : Config.PORT;

httpServer.listen(PORT, () => {
    console.log(`Server listen on port: ${PORT}`);
});
