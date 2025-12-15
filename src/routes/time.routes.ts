import express from "express";
import { timeController } from "../controllers/time.controller";

export const timeRouter = express.Router();

timeRouter.get("/get-time", timeController);
